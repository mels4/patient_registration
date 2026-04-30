<?php

namespace App\Http\Controllers;

use App\Http\Requests\PatientRequest;
use App\Http\Requests\PatientUpdateRequest;
use App\Http\Resources\PatientResource;
use App\Models\Patients;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PatientController extends Controller
{
    //GET api/patient
    public function index(Request $request): JsonResponse
    {
        $patient = Patients::query()
            ->when($request->search, fn($a, $b) =>
            $a->where('full_name', 'like', "%{s}")
                ->orWhere('identifier', 'like', "%{s}")
                ->orWhere('phone', 'like', "%{s}"))
            ->when($request->gender, fn($a, $c) => $a->where('gender', $c))
            ->when($request->with_trashed, fn($a) => $a->withTrashed())
            ->latest()
            ->paginate($request->per_page ?? 10);

        return response()->json([
            'success' => true,
            'data' => PatientResource::collection($patient),
            'meta' => [
                'current_page' => $patient->currentPage(),
                'last_page' => $patient->lastPage(),
                'per_page' => $patient->perPage(),
                'total' => $patient->total()
            ]
        ]);
    }
    //POST api/patient
    public function add(PatientRequest $request): JsonResponse
    {
        $patient = Patients::create($request->validated());

        return response()->json([
            'success' => true,
            'message' => 'Berhasil ditambahkan',
            'data' => new PatientResource($patient)
        ], 201);
    }

    //GET api/patient/{id}
    public function getData(Patients $patient): JsonResponse
    {
        $patient->load('latestRegister', 'patientRegister.officer');

        return response()->json([
            'success' => true,
            'data' => new PatientResource($patient)
        ]);
    }
    //PUT api/patient/{id}
    public function update(PatientUpdateRequest $request, Patients $patient): JsonResponse
    {
        $patient->update($request->validated());
        return response()->json([
            'success' => true,
            'message' => 'Data berhasil diubah',
            'data' => new PatientResource($patient)
        ]);
    }
    //DELETE api/patient/{id}
    public function delete(Patients $patient): JsonResponse
    {
        $patient->delete();
        return response()->json([
            'success' => true,
            'message' => 'Data pasient berhasil dihapus'
        ]);
    }

    //POST api/patient/{id}/restore
    public function restore(int $id): JsonResponse
    {
        $patient = Patients::withTrashed()->findOrFail($id);
        $patient->restore();

        return response()->json([
            'success' => true,
            'message' => 'Data pasien berhasil dikembalikan',
            'data' => new PatientResource($patient)

        ]);
    }
    //DELETE api/patient/{id}/force
    public function deletePermanent(int $id): JsonResponse
    {
        $patient = Patients::withTrashed()->findOrFail($id);

        $patient->forceDelete();

        return response()->json([
            'success' => true,
            'message' => 'data pasien berhasil dihapus secara permanen'
        ]);
    }
}
