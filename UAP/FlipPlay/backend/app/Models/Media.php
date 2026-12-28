<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Media extends Model
{
    use HasFactory;

    protected $table = 'media';

    protected $fillable = [
        'title',
        'creator',
        'year',
        'aura',
        'type',
        'file_path',
        'thumbnail_path',
        'description',
        'release_year',
    ];

    /**
     * Relasi ke pengguna yang menyimpan media ini di koleksinya.
     */
    public function users(): BelongsToMany
    {
        return $this->belongsToMany(User::class, 'media_user')->withTimestamps();
    }

    /**
     * Relasi ke rating yang diberikan untuk media ini.
     */
    public function ratings(): HasMany
    {
        return $this->hasMany(Rating::class);
    }
}
