<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\MateriController;
use App\Http\Controllers\Api\QuizController;
use Illuminate\Support\Facades\Route;

Route::prefix('auth')->middleware(['web'])->group(function () {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);
    Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth');
    Route::get('/user', [AuthController::class, 'user'])->middleware('auth');
});

Route::prefix('materi')->middleware(['web', 'auth'])->group(function () {
    Route::get('/', [MateriController::class, 'index']);
    Route::post('/', [MateriController::class, 'store']);
    Route::get('/{id}', [MateriController::class, 'show']);
    Route::put('/{id}', [MateriController::class, 'update']);
    Route::delete('/{id}', [MateriController::class, 'destroy']);
});

Route::prefix('quizzes')->middleware(['web', 'auth'])->group(function () {
    Route::get('/', [QuizController::class, 'index']);
    Route::get('/{id}', [QuizController::class, 'show']);
    Route::post('/', [QuizController::class, 'store']);
});

