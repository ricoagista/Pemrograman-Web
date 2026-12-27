<?php
use Illuminate\Database\Migrations\Migration; use Illuminate\Database\Schema\Blueprint; use Illuminate\Support\Facades\Schema;
return new class extends Migration { public function up():void{Schema::table('books',fn(Blueprint $t)=>$t->string('file_path')->nullable()->after('member_id'));} public function down():void{Schema::table('books',fn(Blueprint $t)=>$t->dropColumn('file_path'));} };