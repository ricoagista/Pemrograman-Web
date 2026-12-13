<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\CreatorStudioController;
use App\Http\Controllers\MediaController;
use App\Http\Controllers\UserCollectionController;
use Illuminate\Support\Facades\Route;

// Endpoint autentikasi yang dapat diakses umum.
Route::prefix('auth')->group(function (): void {
    Route::post('/register', [AuthController::class, 'register'])->name('auth.register');
    Route::post('/login', [AuthController::class, 'login'])->name('auth.login');
});

// Endpoint baca media dan koleksi yang tetap publik seperti modul sebelumnya.
Route::get('/media', [MediaController::class, 'index']);
Route::get('/media/{media}', [MediaController::class, 'show']);
Route::get('/users/{user}/collection', [UserCollectionController::class, 'index']);

Route::middleware('auth:api')->group(function (): void {
    Route::get('/auth/me', [AuthController::class, 'me']);
    Route::post('/auth/logout', [AuthController::class, 'logout']);

    // Perubahan data umum memerlukan identitas pemilik token.
    Route::post('/media', [MediaController::class, 'store']);
    Route::patch('/media/{media}', [MediaController::class, 'update']);
    Route::put('/media/{media}', [MediaController::class, 'update']);
    Route::post('/users/{user}/collection', [UserCollectionController::class, 'store']);
    Route::delete('/users/{user}/collection/{media}', [UserCollectionController::class, 'destroy']);

    // Urutan wajib: auth:api lebih dulu, lalu role:creator.
    Route::prefix('creator-studio')->middleware('role:creator')->group(function (): void {
        Route::get('/media', [CreatorStudioController::class, 'index']);
        Route::post('/media', [CreatorStudioController::class, 'store']);
        Route::get('/media/{media}', [CreatorStudioController::class, 'show']);
        Route::match(['put', 'patch'], '/media/{media}', [CreatorStudioController::class, 'update']);
        Route::delete('/media/{media}', [CreatorStudioController::class, 'destroy']);
    });
});
