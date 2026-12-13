<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class CreatorSeeder extends Seeder
{
    /**
     * Create the documented Creator Studio account.
     */
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'creator@flipplay.test'],
            [
                'name' => 'FlipPlay Creator',
                'password' => 'creatorpassword',
                'role' => 'creator',
            ]
        );
    }
}
