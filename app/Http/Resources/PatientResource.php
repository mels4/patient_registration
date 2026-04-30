<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PatientResource extends JsonResource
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
            'name' => $this->full_name,
            'nik' => $this->identifier,
            'birth_place' => $this->birth_place,
            'birth_date' => $this->birth_date?->format('d-m-Y'),
            'address' => $this->address,
            'phone_number' => $this->phone_number,
            'gender' => $this->gender,
            'blood_type' => $this->blood_type,
            'allergies' => $this->allergies,
            'latest_queue' => new PatientRegisterResource($this->whenLoaded('latestRegister')),
            'queue' => PatientRegisterResource::collection($this->whenLoaded('patientRegister')),
            'created_at' => $this->created_at?->format('d-M-Y H:m:s'),
            'deleted_at' => $this->deleted_at
        ];
    }
}
