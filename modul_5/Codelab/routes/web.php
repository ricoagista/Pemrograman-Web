<?php

use App\Http\Controllers\BookWebController;
use Illuminate\Support\Facades\Route;

Route::get('/', fn () => view('welcome'));
Route::get('/books', [BookWebController::class, 'index'])->name('books.index');
