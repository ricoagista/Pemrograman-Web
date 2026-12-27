<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return response()->json([
        'name' => 'FlipPlay API',
        'version' => '1.0',
        'frontend' => 'http://127.0.0.1:5173/index.html',
    ]);
});
