<?php
namespace Database\Seeders; use Illuminate\Database\Seeder; use App\Models\User;
class AdminSeeder extends Seeder { public function run():void{$u=User::firstOrNew(['email'=>'admin@gmail.com']);$u->forceFill(['name'=>'Admin','password'=>'11223344','role'=>'admin']);$u->save();} }