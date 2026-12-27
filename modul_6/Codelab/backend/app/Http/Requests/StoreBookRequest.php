<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreBookRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $isPatch = $this->isMethod('PATCH') || $this->input('_method') === 'PATCH';

        return [
            'title' => $isPatch ? 'sometimes|string|max:255' : 'required|string|max:255',
            'author' => $isPatch ? 'sometimes|string|max:255' : 'required|string|max:255',
            'file_path' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:10240',
        ];
    }

    public function messages(): array
    {
        return [
            'title.required' => 'Judul buku wajib diisi',
            'author.required' => 'Nama penulis wajib diisi',
            'file_path.image' => 'Cover harus berupa gambar',
            'file_path.mimes' => 'Cover harus berformat JPG, JPEG, PNG, atau WEBP',
            'file_path.max' => 'Ukuran cover maksimal 10 MB',
        ];
    }
}
