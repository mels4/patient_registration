<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Patient_registers extends Model
{

    protected $fillable = [
        'patient_id',
        'queue_number',
        'queue_date',
        'polyclinic',
        'problem',
        'status',
        'created_by',
        'called_at',
        'done_at'
    ];

    protected $casts = [
        'queue_date' => 'date',
        'called_at' => 'datetime',
        'done_at' => 'datetime'
    ];

    public function patient(): BelongsTo
    {
        return $this->belongsTo(Patients::class);
    }

    public function officer(): BelongsTo
    {
        return $this->belongsTo(Users::class);
    }

    public function scopeToday($query)
    {
        return $query->whereDate('queue_date', today());
    }

    public function scopeByPolyclinic($query, string $polyclinic)
    {
        return $query->where('polyclinic', $polyclinic);
    }
}
