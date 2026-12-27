<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Add optional thumbnail storage path to media.
     */
    public function up(): void
    {
        Schema::table('media', function (Blueprint $table): void {
            $table->string('file_path')->nullable()->after('type');
        });
    }

    /**
     * Remove the thumbnail storage path.
     */
    public function down(): void
    {
        Schema::table('media', function (Blueprint $table): void {
            $table->dropColumn('file_path');
        });
    }
};
