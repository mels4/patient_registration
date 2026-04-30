<?php

namespace App\Http\Requests;

// use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class PatientRegisterRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'patient_id' => 'sometimes|required|exists:patients,id',
            'polyclinic' => 'sometimes|required|string|in:umum,gigi,kandungan,anak,mata,tht',
            'problem' => 'nullable|string|max:300',
            'queue_date' => 'nullable|date|after_or_equal:today'
        ];
    }

    public function messages(): array
    {
        return [
            'patient_id.required' => 'Pilih nama pasien',
            'patient_id.exists' => 'Pasien tidak ditemukan',
            'polyclinic.required' => 'Wajib diisi',
            'polyclinic.in' => 'Polyclinik tidak tersedia',
            'queue_date.after_or_equal' => 'Tanggal antrian disesuaikan'
        ];
    }
}
