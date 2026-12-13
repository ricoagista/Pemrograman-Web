<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreCreatorMediaRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Validate a new Creator Studio media item and optional thumbnail.
     *
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:255', 'unique:media,title'],
            'creator' => ['required', 'string', 'max:255'],
            'year' => ['required', 'integer', 'min:1000', 'max:2100'],
            'aura' => ['nullable', 'string', Rule::in(['High Energy', 'Melancholy', 'Cozy'])],
            'type' => ['required', 'string', Rule::in(['anime', 'manga'])],
            'file' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:10240'],
        ];
    }
}
