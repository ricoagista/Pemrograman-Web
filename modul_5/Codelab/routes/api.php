<?php
use App\Http\Controllers\{AuthController,BookController,MemberController}; use Illuminate\Support\Facades\Route;
Route::prefix('auth')->group(function(){Route::post('register',[AuthController::class,'register']);Route::post('login',[AuthController::class,'login']);Route::middleware('auth:api')->group(function(){Route::get('me',[AuthController::class,'me']);Route::post('logout',[AuthController::class,'logout']);});});
Route::apiResource('books',BookController::class)->only(['index','show']);
// Operasi mutasi dan seluruh member admin-only karena menerima data/ID lintas pengguna.
Route::middleware(['auth:api','role:admin'])->group(function(){Route::apiResource('books',BookController::class)->except(['index','show']);Route::apiResource('members',MemberController::class);Route::post('members/{member}/borrow-book',[MemberController::class,'borrowBook']);Route::patch('members/{member}/return-book/{book}',[MemberController::class,'returnBook']);});