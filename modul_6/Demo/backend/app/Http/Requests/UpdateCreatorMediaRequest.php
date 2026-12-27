<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateCreatorMediaRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Validate partial Creator Studio updates and optional replacement thumbnail.
     *
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        $mediaId = $this->route('media')?->id ?? $this->route('media');

        return [
            'title' => ['sometimes', 'string', 'max:255', Rule::unique('media', 'title')->ignore($mediaId)],
            'creator' => ['sometimes', 'string', 'max:255'],
            'year' => ['sometimes', 'integer', 'min:1000', 'max:2100'],
            'aura' => ['sometimes', 'nullable', 'string', Rule::in(['High Energy', 'Melancholy', 'Cozy'])],
            'type' => ['sometimes', 'string', Rule::in(['anime', 'manga'])],
            'file' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:10240'],
        ];
    }
}
