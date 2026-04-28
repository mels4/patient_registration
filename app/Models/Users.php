<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
// use Illuminate\Database\Eloquent\Model;
use Laravel\Sanctum\HasApiTokens;

class Users extends Authenticatable
{
    use HasApiTokens, Notifiable;

    protected $fillable = ['email', 'email', 'password', 'role', 'is_active'];
    protected $hidden = ['password', 'remember_token'];

    protected $casts = [
        'password' => 'hashed',
        'is_active' => 'boolean',
    ];

    public function isAdmin(): bool
    {
        return $this->role === 'admin';
    }

    public function isOfficer(): bool
    {
        return $this->role === 'officer';
    }

    public function isDoctor(): bool
    {
        return $this->role === 'doctor';
    }

    public function getRoleLabel(): string
    {
        return match ($this->role) {
            'admin' => 'Administrator',
            'officer' => 'Petugas Loket',
            'doctor' => 'Doker',
            default => $this->role
        };
    }

    //
}
