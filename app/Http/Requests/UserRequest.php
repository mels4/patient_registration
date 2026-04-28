<?php

namespace App\Http\Requests;

// use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class UserRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return false;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {

        //

        $userId = $this->route('user')?->id;
        $isEdit = $this->isMethod('PUT') || $this->isMethod('PATCH');

        return [
            'name' => 'required|string|min:3|max:100',
            'email' => "required|email|unique:users,email,{$userId}",
            'password' => $isEdit ? 'nullable|string|min:8' : 'required|string|min:8',
            'role' => 'required|in:admin,officer,doctor',
            'is_active' => 'nullable|boolean'
        ];
    }

    public function messages(): array
    {
        return [
            'name.required' => 'Nama Wajib Diisi',
            'email.required' => 'email Wajib Diisi',
            'email.unique' => 'email sudah digunakan',
            'password.required' => 'password Wajib Diisi',
            'password.min' => 'password minimal 8',
            'role.required' => 'Nama Wajib Diisi',
            'role.in' => 'Nama Wajib Diisi',
        ];
    }
}
