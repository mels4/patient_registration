<?php

namespace App\Http\Controllers;

use App\Http\Requests\PatientRegisterRequest;
use App\Http\Resources\PatientRegisterResource;
use App\Models\Patient_registers;
use App\Services\PatientRegisterService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PatientRegisterController extends Controller

{

    public function __construct(private PatientRegisterService $registerService) {}
    // GET /api/patient/register
    public function index(Request $request): JsonResponse
    {
        $request->validate([
            'polyclinic' => 'nullable|string',
            'date' => 'nullable|date',
            'status' => 'nullable|in:waiting,in_progress,done,cancelled'
        ]);
        $register = Patient_registers::with(['patient', 'officer'])
            ->when($request->polyclinic, fn($a, $b) => $a->where('polyclinic', $b))
            ->when($request->date, fn($a, $c) => $a->whereDate('queue_date', $c))
            ->when(!$request->date, fn($a) => $a->today())
            ->when($request->status, fn($a, $b) => $a->where('status', $b))
            ->orderBy('queue_date')
            ->paginate($request->per_page ?? 15);

        return response()->json([
            'success' => true,
            'data' => PatientRegisterResource::collection($register),
            'meta' => [
                'current_page' => $register->currentPage(),
                'last_page' => $register->lastPage(),
                'per_page' => $register->perPage(),
                'total' => $register->total(),
                'filter' => [
                    'polyclinic' => $request->polyclinic,
                    'date' => $request->date ?? today()->toDateString(),
                    'status' => $request->status
                ]
            ]
        ]);
    }
    public function add(PatientRegisterRequest $request): JsonResponse
    {

        $register = $this->registerService->createRegister([
            ...$request->validated(),
            'created_by' => auth()->id()
        ]);
        $register->load('patient', 'officer');
        return response()->json([
            'success' => true,
            'message' => "Antrian Nomor  {$register->queque_number}",
            'data' => new PatientRegisterResource($register)
        ], 201);
    }

    public function callNext(Request $request): JsonResponse
    {
        $request->validate([
            'polyclinic' => 'nullable|string',

        ]);
        $register = $this->registerService->callNext($request->polyclinic);
        if (!$register) {
            return response()->json([
                'success' => false,
                'message' => 'tidak ada antrian menunggu',
            ]);
        }

        return response()->json([
            'success' => true,
            'message' => 'data berhasil ditampilkan',
            'data' => new PatientRegisterResource($register)
        ]);
    }

    public function getSpesific(Request $request): JsonResponse
    {

        $request->validate([
            'polyclinic' => 'nullable|string',

        ]);
        $polyclinic = $request->polyclinic ?? 'umum';
        $stats = $this->registerService->getTodayQueue($polyclinic);
        return response()->json([
            'success' => true,
            'message' => 'data berhasil ditampilkan',
            'data' => $stats
        ]);
    }

    public function getData(Patient_registers $register): JsonResponse
    {
        $register->load('patient', 'officer');
        return response()->json([
            'success' => true,
            'message' => 'data berhasil ditampilkan',
            'data' => new PatientRegisterResource($register)
        ]);
    }

    public function updateStatus(Request $request, Patient_registers $register): JsonResponse
    {
        $request->validate([
            'status' => 'required|in:waiting,in_progress,done,cancelled'
        ]);
        $allow = $this->registerService->getAllowTransaction($register->status);

        if (!in_array($request->status, $allow)) {
            return response()->json([
                'success' => false,
                'message' => "Status gagal diubah dari {$register->status} ke {$request->status}"
            ], 422);
        }
        $update = ['status' => $request->status];

        if ($request->status === 'in_progress') {
            $update['called_at'] = now();
        }
        if ($request->status === 'done') {
            $update['done_at'] = now();
        }
        $register->update($update);
        return response()->json([
            'success' => true,
            'message' => 'Berhasil Mengubah data',
            'data' => new PatientRegisterResource($register->load(['patient', 'officer']))
        ]);
    }
}
