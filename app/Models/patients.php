<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Queue\Queue;

class Patients extends Model
{
    //

    use SoftDeletes;

    protected $fillable = [
        'full_name',
        'identifier',
        'birth_place',
        'birth_date',
        'address',
        'phone_number',
        'gender',
        'blood_type'
    ];

    protected $casts = [
        'birth_date' => 'date'
    ];

    public function patientRegister(): HasMany
    {
        return $this->hasMany(Patient_registers::class, 'patient_id');
    }

    public function latestRegister(): HasOne
    {
        return $this->hasOne(Patient_registers::class, 'patient_id');
    }
}
