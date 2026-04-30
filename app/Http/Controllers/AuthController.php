<?php

namespace App\Http\Controllers;

use App\Http\Requests\LoginRequest;
use App\Models\Users;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    // GET api/user

    public function login(LoginRequest $request): JsonResponse
    {
        $user = Users::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            throw ValidationException::withMessages([
                'email' => ['Email atau password salah']
            ]);
        }

        if (!$user->is_active) {
            return response()->json([
                'success' => false,
                'message' => 'Akun tidak aktif silahkan hubungi admin'
            ], 403);
        }

        $user->tokens()->delete();
        $token = $user->createToken('patients_apps')->plainTextToken;

        return response()->json([
            'success' => true,
            'message' => 'login berhasil',
            'data' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'token' => $token,
                'role_label' => $user->role

            ]
        ], 200);
    }

    public function me(): JsonResponse
    {
        $user = auth()->user();
        return response()->json([
            'success' => true,
            'data' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role
            ]
        ]);
    }

    public function logout(): JsonResponse
    {
        auth()->user()->currentAccessToken()->delete();

        return response()->json([
            'success' => true,
            'message' => 'berhasil logout'
        ]);
    }
}
