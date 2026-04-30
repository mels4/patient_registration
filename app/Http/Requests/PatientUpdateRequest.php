<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class PatientUpdateRequest extends FormRequest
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

        $id = $this->route('patient')?->id;

        return [
            'full_name'    => 'sometimes|required|string|min:3|max:100',
            'identifier'   => "sometimes|required|digits:16|unique:patients,identifier,{$id}",
            'birth_place'  => 'sometimes|required|string',
            'birth_date'   => 'sometimes|required|date|before:today',
            'address'      => 'sometimes|required|string',
            'phone_number' => [
                'sometimes',
                'required',
                'string',
                'max:15',
                'regex:/^(\+62|62|0)[0-9]{8,12}$/',
            ],
            'gender'       => 'sometimes|required|in:Men,Women',
            'blood_type'   => 'nullable|in:A,B,O,A+,A-,B+,B-,O+,O-',
            'allergies'    => 'nullable|string|max:400',
        ];
    }

    public function messages(): array
    {
        return [
            'full_name.required' => 'Nama harus diisi',
            'identifier.required' => 'nik harus diisi',
            'identifier.digits' => 'nik tidak valid',
            'identifier.unique' => 'nik sudah terdaftar',
            'birth_place.required' => 'Tempat lahir harus diisi',
            'birth_date.required' => 'Tanggal lahir harus diisi',
            'birth_date.before' => 'Tanggal lahir tidak valid',
            'address.required' => 'Alamat harus diisi',
            'gender.required' => 'Jenis kelamin harus diisi',
            'gender.in' => 'Jenis kelamin wajib dipilih',
        ];
    }
}
