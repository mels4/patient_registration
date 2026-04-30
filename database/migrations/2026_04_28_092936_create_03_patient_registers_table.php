<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('patient_registers', function (Blueprint $table) {
            $table->id();
            $table->foreignId('patient_id')->constrained('patients')->casadeOnDelete();
            $table->unsignedSmallInteger('queue_number');
            $table->date('queue_date');
            $table->string('polyclinic', 30);
            $table->text('problem')->nullable();
            $table->enum('status', ['waiting', 'in_progress', 'done', 'cancelled']);
            $table->foreignId('created_by')->constrained('users');
            $table->timestamp('called_at')->nullable();
            $table->timestamp('done_at')->nullable();
            $table->timestamps();

            $table->unique(['queue_number', 'queue_date', 'polyclinic'], 'unique_queue_per_day');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('patient_registers');
    }
};
