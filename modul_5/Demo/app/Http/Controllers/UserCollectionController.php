<?php

namespace App\Http\Controllers;

use App\Http\Resources\MediaResource;
use App\Models\Media;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class UserCollectionController extends Controller
{
    /**
     * Tampilkan koleksi media milik user.
     */
    // GET /api/users/{user}/collection: daftar koleksi user; status 200.
    public function index(): AnonymousResourceCollection
    {
        return MediaResource::collection(auth('api')->user()->media()->with('users')->get());
    }

    /**
     * Tambahkan media ke dalam koleksi user.
     */
    // POST /api/users/{user}/collection: attach media ke koleksi; status 409 jika sudah ada, 201 jika berhasil.
    public function store(Request $request): JsonResponse
    {
        $user = auth('api')->user();
        $validated = $request->validate([
            'media_id' => ['required', 'exists:media,id'],
        ], [
            'media_id.required' => 'ID media wajib diisi.',
            'media_id.exists' => 'Media tidak ditemukan.',
        ]);

        $mediaId = (int) $validated['media_id'];

        // Cek apakah media sudah ada di koleksi user
        if ($user->media()->where('media.id', $mediaId)->exists()) {
            // Media sudah ada di koleksi, sehingga permintaan ditolak dengan status 409.
            return response()->json([
                'message' => 'Media sudah ada di koleksi.',
            ], 409);
        }

        $user->media()->attach($mediaId);

        return response()->json([
            'message' => 'Media berhasil ditambahkan ke koleksi.',
        ], 201);
    }

    /**
     * Hapus media dari koleksi user.
     */
    // DELETE /api/users/{user}/collection/{media}: detach media; status 404 jika tidak ada, 200 jika berhasil.
    public function destroy(Media $media): JsonResponse
    {
        $user = auth('api')->user();
        // Cek apakah media benar-benar ada di koleksi user
        if (! $user->media()->where('media.id', $media->id)->exists()) {
            // Media tidak ada di koleksi user, sehingga respons menggunakan status 404.
            return response()->json([
                'message' => 'Media tidak ditemukan dalam koleksi user.',
            ], 404);
        }

        $user->media()->detach($media->id);

        return response()->json([
            'message' => 'Media berhasil dihapus dari koleksi.',
        ], 200);
    }
}
