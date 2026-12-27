<?php

namespace App\Http\Controllers;

use App\Http\Requests\LoginRequest;
use App\Http\Requests\RegisterRequest;
use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Http\JsonResponse;

class AuthController extends Controller
{
    /**
     * Daftarkan pengguna baru.
     */
    // POST /api/auth/register: buat akun baru; status 201 (validasi gagal: 422).
    public function register(RegisterRequest $request): JsonResponse
    {
        // Validated hanya memuat name/email/password. Karena model User punya cast
        // 'password' => 'hashed', kata sandi akan di-hash otomatis saat disimpan.
        $user = User::create(array_merge($request->validated(), ['role' => 'user']));

        return response()->json([
            'message' => 'Registrasi berhasil.',
            'user' => new UserResource($user),
        ], 201);
    }

    /**
     * Masuk dan terbitkan token JWT.
     */
    // POST /api/auth/login: tukar kredensial dengan token; status 200 (kredensial salah: 401).
    public function login(LoginRequest $request): JsonResponse
    {
        $credentials = $request->only('email', 'password');

        if (! $token = auth('api')->attempt($credentials)) {
            return response()->json([
                'message' => 'Email atau kata sandi salah.',
            ], 401);
        }

        return response()->json([
            'message' => 'Login berhasil.',
            'token' => $token,
            'user' => new UserResource(auth('api')->user()),
        ], 200);
    }

    /**
     * Data pengguna yang sedang login.
     */
    // GET /api/auth/me: profil pemilik token; status 200 (tanpa token: 401).
    public function me(): JsonResponse
    {
        return response()->json([
            'user' => new UserResource(auth('api')->user()),
        ], 200);
    }

    /**
     * Logout dan masukkan token ke blacklist.
     */
    // POST /api/auth/logout: blacklist token aktif; status 200. Token lama ditolak 401 setelahnya.
    public function logout(): JsonResponse
    {
        auth('api')->logout();

        return response()->json([
            'message' => 'Logout berhasil.',
        ], 200);
    }
}
