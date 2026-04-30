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
        Schema::create('patients', function (Blueprint $table) {
            $table->id();
            $table->string('full_name', 200);
            $table->string('identifier', 16)->unique();
            $table->string('birth_place');
            $table->date('birth_date');
            $table->string('address');
            $table->string('phone_number');
            $table->enum('gender', ['Men', 'Women']);
            $table->string('blood_type', 3)->nullable();
            $table->string('allergies')->nullable();
            $table->softDeletes();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('patients');
    }
};
