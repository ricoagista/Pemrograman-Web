<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BookWebController extends Controller
{
    public function index()
    {
        $response = app()->handle(Request::create('/api/books', 'GET', server: ['HTTP_ACCEPT' => 'application/json']));
        $json = json_decode($response->getContent(), true);
        return view('books.index', ['data' => $json['data'] ?? [], 'meta' => $json['meta'] ?? [], 'links' => $json['links'] ?? []]);
    }
}
