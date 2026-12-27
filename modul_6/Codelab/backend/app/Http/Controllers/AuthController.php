<?php
namespace App\Http\Controllers;
use App\Http\Requests\LoginRequest;
use App\Http\Requests\RegisterRequest;
use App\Models\User;
use Illuminate\Http\JsonResponse;
class AuthController extends Controller
{
 public function login(LoginRequest $request): JsonResponse { $token=auth('api')->attempt($request->only('email','password')); if(!$token)return response()->json(['message'=>'Email atau kata sandi salah.'],401); return response()->json(['message'=>'Login berhasil.','user'=>auth('api')->user()->only(['id','name','email','role']),'token'=>$token]); }
 public function logout(): JsonResponse { auth('api')->logout(); return response()->json(['message'=>'Logout berhasil.']); }
 public function me(): JsonResponse { return response()->json(['user'=>auth('api')->user()->only(['id','name','email','role'])]); }
 public function register(RegisterRequest $request): JsonResponse { $user=User::create($request->validated()); return response()->json(['message'=>'Registrasi berhasil.','user'=>$user->only(['id','name','email','role'])],201); }
}
