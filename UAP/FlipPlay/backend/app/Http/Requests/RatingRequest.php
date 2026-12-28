<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class RatingRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Aturan validasi untuk membuat dan mengubah rating.
     *
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        $rules = [
            'rating' => ['required', 'integer', 'between:1,5'],
        ];

        if ($this->isMethod('post')) {
            $rules['media_id'] = ['required', 'exists:media,id'];
        }

        return $rules;
    }

    /**
     * Pesan error dalam Bahasa Indonesia.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'media_id.required' => 'ID media wajib diisi.',
            'media_id.exists' => 'Media tidak ditemukan.',
            'rating.required' => 'Rating wajib diisi.',
            'rating.integer' => 'Rating harus berupa angka.',
            'rating.between' => 'Rating harus bernilai antara 1 sampai 5.',
        ];
    }
}
