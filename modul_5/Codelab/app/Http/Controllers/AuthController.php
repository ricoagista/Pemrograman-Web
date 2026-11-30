<?php

namespace App\Http\Controllers;

use App\Http\Requests\LoginRequest;
use App\Http\Requests\RegisterRequest;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function register(RegisterRequest $request)
    {
        $user = User::create($request->validated());
        return response()->json(['message' => 'User registered successfully', 'user' => $user], 201);
    }

    public function login(LoginRequest $request)
    {
        if (! $token = auth('api')->attempt($request->only('email', 'password'))) {
            return response()->json(['message' => 'Invalid email or password'], 401);
        }
        return response()->json(['message' => 'Login successfully', 'user' => auth('api')->user(), 'token' => $token]);
    }

    public function me() { return response()->json(['user' => auth('api')->user()]); }
    public function logout() { auth('api')->logout(); return response()->json(['message' => 'Successfully logged out']); }
}
