<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\PatientController;
use App\Http\Controllers\PatientRegisterController;
use App\Http\Controllers\UserController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);

    Route::middleware('role:admin')->group(function () {

        Route::get('/users', [UserController::class, 'index']);
        Route::post('/users', [UserController::class, 'add']);
        Route::get('/users/{users}', [UserController::class, 'show']);

        Route::post('/patient/{patient}/restore', [PatientController::class, 'restore']);
        Route::delete('/patient/{patient}/force', [PatientController::class, 'deletePermanet']);
    });


    Route::middleware('role:admin,officer,doctor')->group(function () {
        Route::get('/patient/register', [PatientRegisterController::class, 'index']);
        Route::get('/patient/register/stats', [PatientRegisterController::class, 'getSpesific']);
        Route::post('/patient/register/next', [PatientRegisterController::class, 'callNext']);
        Route::get('/patient/register/{register}', [PatientRegisterController::class, 'getData']);
        Route::put('/patient/register/{register}/status', [PatientRegisterController::class, 'updateStatus']);

        Route::get('/patient', [PatientController::class, 'index']);
    });

    Route::middleware('role:admin,officer')->group(function () {

        Route::post('/patient/register', [PatientRegisterController::class, 'add']);

        Route::post('/patient', [PatientController::class, 'add']);
        Route::get('/patient/{patient}', [PatientController::class, 'getData']);
        Route::put('/patient/{patient}', [PatientController::class, 'update']);
        Route::delete('/patient/{patient}', [PatientController::class, 'delete']);
    });
});

// Route::get('/user', function (Request $request) {
//     return $request->user();
// })->middleware('auth:sanctum');
