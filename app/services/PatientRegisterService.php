<?php

namespace App\Services;

use App\Models\Patient_registers;
use Illuminate\Support\Facades\DB;

class PatientRegisterService
{
    public function generateQueue(string $polyclinic, string $date): int
    {
        return DB::transaction(function () use ($polyclinic, $date) {
            $last = Patient_registers::whereDate('queue_date', $date)
                ->where('polyclinic', $polyclinic)
                ->lockForUpdate()
                ->max('queue_number');
            return ($last ?? 0) + 1;
        });
    }

    public function createRegister(array $data): Patient_registers
    {
        $date = $data['queue_date'] ?? today()->toDateString();

        return DB::transaction(function () use ($data, $date) {
            $number = $this->generateQueue($data['polyclinic'], $date);

            return Patient_registers::create([
                'patient_id' => $data['patient_id'],
                'created_by' => $data['created_by'],
                'queue_number' => $number,
                'queue_date' => $date,
                'polyclinic' => $data['polyclinic'],
                'problem' => $data['problem'] ?? null,
                'status' => 'waiting'
            ]);
        });
    }

    public function callNext(string $polyclinic): ?Patient_registers
    {
        return DB::transaction(function () use ($polyclinic) {
            $registers = Patient_registers::today()
                ->byPolyclinic($polyclinic)
                ->where('status', 'waiting')
                ->orderBy('queue_number')
                ->lockForUpdate()
                ->first();

            if ($registers) {
                $registers->update([
                    'status' => 'in_progress',
                    'called_at' => now()
                ]);
            }
            return $registers;
        });
    }

    public function getTodayQueue(string $polyclinic): array
    {
        $registers = Patient_registers::today()->byPolyclinic($polyclinic)->get();

        $currentRegister = $registers->where('status', 'in_progress')->first();
        $next = $registers->where('status', 'waiting')->sortBy('queue_number')->first();

        return [
            'total' => $registers->count(),
            'waiting' => $registers->where('status', 'waiting')->count(),
            'in_progress' => $registers->where('status', 'in_progress')->count(),
            'done' => $registers->where('status', 'done')->count(),
            'cancelled' => $registers->where('status', 'cancelled')->count(),
            'current' => $currentRegister,
            'next' => $next,
            // 'polyclinic' => $polyclinic,
            'date' => today()->toDateString()

        ];
    }

    public function getAllowTransaction(string $currentStatus): array
    {
        return match ($currentStatus) {
            'waiting' => ['in_progress', 'cancelled'],
            'in_progress' => ['done', 'cancelled'],
            'done' => [],
            'cancelled' => ['waiting'],
            default => []
        };
    }
}
