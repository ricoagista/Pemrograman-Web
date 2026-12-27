<?php

namespace Database\Seeders;

use App\Models\Book;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(['email' => 'admin@gmail.com'], ['name' => 'Admin Perpustakaan', 'password' => 'admin123', 'role' => 'admin']);
        User::updateOrCreate(['email' => 'user@gmail.com'], ['name' => 'User Perpustakaan', 'password' => 'user123', 'role' => 'user']);
        $this->call(MemberSeeder::class);
        Book::insert([
            ['title' => 'Laskar Pelangi', 'author' => 'Andrea Hirata', 'created_at' => now(), 'updated_at' => now()],
            ['title' => 'Bumi Manusia', 'author' => 'Pramoedya Ananta Toer', 'created_at' => now(), 'updated_at' => now()],
            ['title' => 'Filosofi Teras', 'author' => 'Henry Manampiring', 'created_at' => now(), 'updated_at' => now()],
            ['title' => 'Laut Bercerita', 'author' => 'Leila S. Chudori', 'created_at' => now(), 'updated_at' => now()],
            ['title' => 'Negeri 5 Menara', 'author' => 'Ahmad Fuadi', 'created_at' => now(), 'updated_at' => now()],
            ['title' => 'Pulang', 'author' => 'Tere Liye', 'created_at' => now(), 'updated_at' => now()],
        ]);
    }
}

