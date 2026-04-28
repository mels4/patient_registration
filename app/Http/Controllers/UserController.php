<?php

namespace App\Http\Controllers;

use App\Http\Requests\UserRequest;
use Illuminate\Foundation\Auth\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Hash;

class UserController extends Controller
{
    // GET api/user
    public function index(): JsonResponse
    {
        $user = User::orderBy('role')->orderBy('name')->get()->map(fn($usr) => $this->formatUser($usr));

        return response()->json([
            'success' => true,
            'data' => $user
        ]);
    }

    // Get api/user/{userid}
    public function show(User $user): JsonResponse
    {
        return response()->json([
            'success' => true,
            'date' => $this->formatUser($user)
        ]);
    }

    // POST api/user
    public function add(UserRequest $request): JsonResponse
    {
        $user = User::create([
            ...$request->validated(),
            'password' => Hash::make($request->password)
        ]);

        return response()->json([
            'sucess' => true,
            'message' => 'user berhasil ditambah',
            'data' => $this->formatUser($user)
        ]);
    }

    public function edit(UserRequest $request, User $user): JsonResponse
    {

        $data = $request->validated();

        if (!empty($data['password'])) {
            $data['password'] = Hash::make($data['password']);
        } else {
            unset($data['password']);
        }

        $user->update($data);
        return response()->json([
            'success' => true,
            'message' => 'berhasil mengubah data',
            'data' => $this->formatUser($data)
        ]);
    }

    // public function remove(User $user): JsonResponse
    // {
    //     if ($user->id === auth()->id()) {
    //         return response()->json([
    //             'success' => false,
    //             'message' => 'gagal menghapus user, karena akun anda sendiri'
    //         ]);
    //     };

    //     $user->delete();

    //     return response()->json([
    //         'success' => true,
    //         'messgae' => 'user berhasil dihapus'
    //     ]);
    // }

    private function formatUser(User $user): array
    {
        return [
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'role' => $user->role,
            'is_active' => $user->is_active
        ];
    }
}
