<?php

namespace Database\Seeders;

use App\Models\Users;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $users = [
            [
                'name'      => 'Administrator',
                'email'     => 'admin@klinik.id',
                'password'  => Hash::make('password123'),
                'role'      => 'admin',
                'is_active' => true,
            ],
            [
                'name'      => 'Petugas Loket',
                'email'     => 'petugas@klinik.id',
                'password'  => Hash::make('password123'),
                'role'      => 'officer',
                'is_active' => true,
            ],
            [
                'name'      => 'dr. Budi Santoso',
                'email'     => 'dokter@klinik.id',
                'password'  => Hash::make('password123'),
                'role'      => 'doctor',
                'is_active' => true,
            ],
        ];

        foreach ($users as $userData) {
            Users::firstOrCreate(['email' => $userData['email']], $userData);
        }
    }
}
