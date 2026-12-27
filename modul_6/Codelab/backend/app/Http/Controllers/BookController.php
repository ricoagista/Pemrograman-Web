<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreBookRequest;
use App\Http\Resources\BookResource;
use App\Models\Book;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class BookController extends Controller
{
    public function index(Request $request)
    {
        $books = Book::with('member')
            ->when($request->filled('search'), fn ($query) => $query->where(fn ($q) => $q
                ->where('title', 'like', '%' . $request->search . '%')
                ->orWhere('author', 'like', '%' . $request->search . '%')))
            ->paginate(10);

        return BookResource::collection($books);
    }

    public function show(Book $book)
    {
        return new BookResource($book->load('member'));
    }

    public function store(StoreBookRequest $request)
    {
        $data = $request->validated();
        if ($request->hasFile('file_path')) {
            $data['file_path'] = $request->file('file_path')->store('books', 'public');
        }

        $book = Book::create($data);
        return (new BookResource($book->load('member')))->response()->setStatusCode(201);
    }

    public function update(StoreBookRequest $request, Book $book)
    {
        $data = $request->validated();
        if ($request->hasFile('file_path')) {
            if ($book->file_path) Storage::disk('public')->delete($book->file_path);
            $data['file_path'] = $request->file('file_path')->store('books', 'public');
        }

        $book->update($data);
        return new BookResource($book->fresh()->load('member'));
    }

    public function destroy(Book $book)
    {
        if ($book->file_path) Storage::disk('public')->delete($book->file_path);
        $book->delete();
        return response()->json(['message' => 'Buku berhasil dihapus']);
    }
}
