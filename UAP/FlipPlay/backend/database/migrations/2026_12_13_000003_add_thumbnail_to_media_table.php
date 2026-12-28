<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
return new class extends Migration {
    public function up(): void { Schema::table('media', function (Blueprint $table) { $table->string('thumbnail_path')->nullable(); $table->text('description')->nullable(); $table->unsignedSmallInteger('release_year')->nullable(); }); }
    public function down(): void { Schema::table('media', function (Blueprint $table) { $table->dropColumn(['thumbnail_path','description','release_year']); }); }
};