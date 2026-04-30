<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PatientRegisterResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'queue_number' => $this->queue_number,
            'queue_display' => str_pad($this->queue_number, 3, '0', STR_PAD_LEFT),
            'queue_date' => $this->queue_date?->format('Y-m-d'),
            'queue_label' => $this->queue_date?->translatedFormat('d F y'),
            'polyclinic' => $this->polyclinic,
            'problem' => $this->problem,
            'status' => $this->status,
            'status_label' => match ($this->status) {
                'waiting' => 'Menunggu',
                'in_progress' => 'Dipanggil',
                'done' => 'Selesai',
                'cancelled' => 'Dibatalkan'
            },
            'officer'    => $this->whenLoaded('officer', fn() => [
                'id'   => $this->officer->id,
                'name' => $this->officer->name,
            ]),
            'called_at' => $this->called_at?->format('H:i'),
            'done_at' => $this->done_at?->format('H:i'),
            'patient' => new PatientResource($this->whenLoaded('patient')),
            'created_at' => $this->created_at?->format('H:i')
        ];
    }
}
