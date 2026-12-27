<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreMediaRequest;
use App\Http\Resources\MediaResource;
use App\Models\Media;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class MediaController extends Controller
{
    /**
     * Tampilkan daftar media dengan filter opsional dan pagination.
     */
    // GET /api/media: daftar media dengan filter search/aura/type dan pagination; status 200.
    public function index(Request $request): AnonymousResourceCollection
    {
        $query = Media::query()->with('users');

        // Filter opsional: pencarian judul (LIKE)
        if ($request->filled('search')) {
            $query->where('title', 'like', '%' . $request->query('search') . '%');
        }

        // Filter opsional: aura (exact match)
        if ($request->filled('aura')) {
            $query->where('aura', $request->query('aura'));
        }

        // Filter opsional: type (exact match)
        if ($request->filled('type')) {
            $query->where('type', $request->query('type'));
        }

        return MediaResource::collection($query->paginate(10));
    }

    /**
     * Buat data media baru.
     */
    // POST /api/media: simpan media baru melalui StoreMediaRequest; status 201 (validasi gagal: 422).
    public function store(StoreMediaRequest $request): JsonResponse
    {
        $media = Media::create($request->validated());

        return (new MediaResource($media))
            ->response()
            ->setStatusCode(201);
    }

    /**
     * Detail satu media beserta pengguna yang mengoleksinya.
     */
    // GET /api/media/{media}: detail media beserta relasi users; status 200 (404 otomatis via route model binding).
    public function show(Media $media): MediaResource
    {
        // Eager load relasi users agar dimuat oleh whenLoaded
        return new MediaResource($media->load('users'));
    }

    /**
     * Perbarui data media (PATCH).
     */
    // PATCH /api/media/{media}: ubah sebagian data media; status 200.
    public function update(StoreMediaRequest $request, Media $media): JsonResponse
    {
        $media->update($request->validated());

        return (new MediaResource($media))
            ->response()
            ->setStatusCode(200);
    }

    /**
     * Hapus data media.
     */
    // DELETE /api/media/{media}: hapus media; status 200.
    public function destroy(Media $media): JsonResponse
    {
        $media->delete();

        return response()->json([
            'message' => 'Media berhasil dihapus.',
        ], 200);
    }
}
