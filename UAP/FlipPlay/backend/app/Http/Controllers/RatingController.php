<?php

namespace App\Http\Controllers;

use App\Http\Requests\RatingRequest;
use App\Http\Resources\RatingResource;
use App\Models\Rating;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class RatingController extends Controller
{
    /**
     * Tampilkan semua rating milik user yang sedang login.
     */
    // GET /api/users/me/ratings: daftar rating sendiri beserta data media; status 200.
    public function index(): AnonymousResourceCollection
    {
        return RatingResource::collection(
            auth('api')->user()->ratings()->with('media')->latest()->get()
        );
    }

    /**
     * Simpan rating baru untuk media.
     */
    // POST /api/users/me/ratings: buat rating milik user login; status 201 (duplikat/validasi: 422).
    public function store(RatingRequest $request): JsonResponse
    {
        $user = auth('api')->user();
        $validated = $request->validated();
        $mediaId = (int) $validated['media_id'];

        if ($user->ratings()->where('media_id', $mediaId)->exists()) {
            return response()->json([
                'message' => 'Kamu sudah memberi rating untuk media ini.',
            ], 422);
        }

        $rating = $user->ratings()->create([
            'media_id' => $mediaId,
            'rating' => (int) $validated['rating'],
        ]);

        return (new RatingResource($rating->load('media')))
            ->response()
            ->setStatusCode(201);
    }

    /**
     * Ubah nilai rating milik sendiri.
     */
    // PATCH /api/users/me/ratings/{rating}: ubah rating; status 200 (bukan milik sendiri: 403).
    public function update(RatingRequest $request, Rating $rating): JsonResponse
    {
        if ((int) $rating->user_id !== (int) auth('api')->id()) {
            return response()->json([
                'message' => 'Anda tidak berhak mengubah rating milik pengguna lain.',
            ], 403);
        }

        $rating->update([
            'rating' => (int) $request->validated('rating'),
        ]);

        return (new RatingResource($rating->load('media')))
            ->response()
            ->setStatusCode(200);
    }

    /**
     * Hapus rating milik sendiri.
     */
    // DELETE /api/users/me/ratings/{rating}: hapus rating; status 200 (bukan milik sendiri: 403).
    public function destroy(Rating $rating): JsonResponse
    {
        if ((int) $rating->user_id !== (int) auth('api')->id()) {
            return response()->json([
                'message' => 'Anda tidak berhak menghapus rating milik pengguna lain.',
            ], 403);
        }

        $rating->delete();

        return response()->json([
            'message' => 'Rating berhasil dihapus.',
        ], 200);
    }
}
