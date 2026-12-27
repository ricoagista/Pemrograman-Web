<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;

class MediaResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'creator' => $this->creator,
            'year' => $this->year,
            'aura' => $this->aura,
            'type' => $this->type,
            'file_path' => $this->file_path,
            'file_url' => $this->file_path ? $request->getSchemeAndHttpHost().Storage::disk('public')->url($this->file_path) : null,
            'thumbnail_path' => $this->thumbnail_path,
            'thumbnail_url' => $this->thumbnail_path ? $request->getSchemeAndHttpHost().Storage::disk('public')->url($this->thumbnail_path) : null,
            'users' => UserResource::collection($this->whenLoaded('users')),
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}
