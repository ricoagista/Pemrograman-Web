<?php

namespace App\Http\Controllers;

use App\Http\Requests\BorrowBookRequest;
use App\Http\Resources\MemberResource;
use App\Models\Book;
use App\Models\Member;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\Request;

class MemberController extends Controller
{
    public function index()
    {
        return MemberResource::collection(Member::with('books')->paginate(10));
    }

    public function show(Member $member)
    {
        return new MemberResource($member->load('books'));
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate(['name' => 'required|string|max:255']);
        return (new MemberResource(Member::create($data)))->response()->setStatusCode(201);
    }

    public function update(Request $request, Member $member): MemberResource
    {
        $member->update($request->validate(['name' => 'required|string|max:255']));
        return new MemberResource($member->fresh()->load('books'));
    }

    public function destroy(Member $member): JsonResponse
    {
        if ($member->books()->exists()) {
            return response()->json(['message' => 'Member masih memiliki buku yang dipinjam.'], 409);
        }
        $member->delete();
        return response()->json(['message' => 'Member berhasil dihapus']);
    }

    public function borrowBook(BorrowBookRequest $request, Member $member): JsonResponse
    {
        return DB::transaction(function () use ($request, $member) {
            $book = Book::lockForUpdate()->find($request->validated('book_id'));
            if (!$book) return response()->json(['message' => 'Buku tidak ditemukan.'], 404);
            if (!$book->is_available) return response()->json(['message' => 'Buku sedang dipinjam.'], 409);

            $book->update(['member_id' => $member->id, 'is_available' => false]);
            return response()->json(['message' => 'Buku berhasil dipinjam.']);
        });
    }

    public function returnBook(Member $member, Book $book): JsonResponse
    {
        if ((int) $book->member_id !== (int) $member->id) {
            return response()->json(['message' => 'Buku tidak sedang dipinjam oleh member ini.'], 409);
        }

        $book->update(['member_id' => null, 'is_available' => true]);
        return response()->json(['message' => 'Buku berhasil dikembalikan.']);
    }
}
