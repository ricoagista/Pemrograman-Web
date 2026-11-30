<?php

namespace App\Http\Controllers;

use App\Models\Book;
use App\Http\Requests\StoreBookRequest;
use App\Http\Resources\BookResource;
use Illuminate\Support\Facades\Storage;

class BookController extends Controller
{
    public function index() { return BookResource::collection(Book::with('member')->paginate(10)); }
    public function show(Book $book) { return new BookResource($book->load('member')); }

    public function store(StoreBookRequest $request)
    {
        $data = $request->validated();
        if ($request->hasFile('file_path')) $data['file_path'] = $request->file('file_path')->store('books', 'public');
        return (new BookResource(Book::create($data)))->response()->setStatusCode(201);
    }

    public function update(StoreBookRequest $request, Book $book)
    {
        $data = $request->validated();
        if ($request->hasFile('file_path')) {
            if ($book->file_path) Storage::disk('public')->delete($book->file_path);
            $data['file_path'] = $request->file('file_path')->store('books', 'public');
        }
        $book->update($data);
        return new BookResource($book);
    }

    public function destroy(Book $book)
    {
        if ($book->file_path) Storage::disk('public')->delete($book->file_path);
        $book->delete();
        return response()->json(['message' => 'Buku berhasil dihapus']);
    }
}
