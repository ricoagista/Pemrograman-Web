<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreCreatorMediaRequest;
use App\Http\Requests\UpdateCreatorMediaRequest;
use App\Http\Resources\MediaResource;
use App\Models\Media;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Support\Facades\Storage;

class CreatorStudioController extends Controller
{
    /**
     * List all content managed in Creator Studio.
     */
    public function index(): AnonymousResourceCollection
    {
        return MediaResource::collection(Media::query()->latest()->paginate(10));
    }

    /**
     * Show one managed content item.
     */
    public function show(Media $media): MediaResource
    {
        return new MediaResource($media->load('users'));
    }

    /**
     * Store a content item and optional thumbnail on the public disk.
     */
    public function store(StoreCreatorMediaRequest $request): JsonResponse
    {
        $data = $request->safe()->except(['file']);

        if ($request->hasFile('file')) {
            $data['file_path'] = $request->file('file')->store('media', 'public');
            $data['thumbnail_path'] = $data['file_path'];
        }

        $media = Media::create($data);

        return (new MediaResource($media))->response()->setStatusCode(201);
    }

    /**
     * Update content and replace the old thumbnail when a new one is supplied.
     */
    public function update(UpdateCreatorMediaRequest $request, Media $media): JsonResponse
    {
        $data = $request->safe()->except(['file']);

        if ($request->hasFile('file')) {
            if ($media->file_path) {
                Storage::disk('public')->delete($media->file_path);
            }

            $data['file_path'] = $request->file('file')->store('media', 'public');
            $data['thumbnail_path'] = $data['file_path'];
        }

        $media->update($data);

        return (new MediaResource($media->refresh()))->response()->setStatusCode(200);
    }

    /**
     * Delete content and its stored thumbnail.
     */
    public function destroy(Media $media): JsonResponse
    {
        if ($media->file_path) {
            Storage::disk('public')->delete($media->file_path);
        }

        $media->delete();

        return response()->json([
            'message' => 'Media berhasil dihapus.',
        ], 200);
    }
}
