<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Users;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        // User::factory()->create([
        //     'name' => 'Test User',
        //     'email' => 'test@example.com',
        // ]);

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
