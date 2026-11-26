<?php

use App\Http\Controllers\MediaController;
use App\Http\Controllers\UserCollectionController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

// CRUD Media (parameters wajib agar route model binding {media} tidak menjadi {medium})
// Baris ini mendaftarkan 5 endpoint CRUD sekaligus: index, show, store, update, dan destroy.
Route::apiResource('media', MediaController::class)->parameters(['media' => 'media']);

// Koleksi pengguna
// Custom action untuk menambah/menghapus relasi many-to-many user-media.
Route::get('/users/{user}/collection', [UserCollectionController::class, 'index']);
Route::post('/users/{user}/collection', [UserCollectionController::class, 'store']);
Route::delete('/users/{user}/collection/{media}', [UserCollectionController::class, 'destroy']);
