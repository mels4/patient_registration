<?php

namespace App\Http\Controllers;

use App\Http\Requests\UserRequest;
use App\Models\Users;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Hash;
use Illuminate\Testing\Fluent\Concerns\Has;

class UserController extends Controller
{
    // GET api/user
    public function index(): JsonResponse
    {
        $user = Users::orderBy('role')->orderBy('name')->get()->map(fn($usr) => $this->formatUser($usr));

        return response()->json([
            'success' => true,
            'data' => $user
        ]);
    }

    // Get api/user/{userid}
    public function show(Users $user): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data' => $this->formatUser($user)
        ]);
    }

    // POST api/user
    public function add(UserRequest $request): JsonResponse
    {

        $validate = $request->validated();
        $validate['password']  = Hash::make($validate['password']);

        $user = Users::create($validate);

        return response()->json([
            'sucess' => true,
            'message' => 'user berhasil ditambah',
            'data' => $this->formatUser($user)
        ]);
    }

    public function edit(UserRequest $request, Users $user): JsonResponse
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

    public function remove(Users $user): JsonResponse
    {
        if ($user->id === auth()->id()) {
            return response()->json([
                'success' => false,
                'message' => 'gagal menghapus user, karena akun anda sendiri'
            ]);
        };

        $user->delete();

        return response()->json([
            'success' => true,
            'messgae' => 'user berhasil dihapus'
        ]);
    }

    private function formatUser(Users $user): array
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
