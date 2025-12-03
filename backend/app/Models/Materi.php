<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Materi extends Model
{
    use HasFactory;

    protected $table = 'materi';

    protected $fillable = [
        'judul',
        'konten',
        'kategori',
        'gambar_path',
        'user_id',
    ];

    /**
     * Get the user that created the materi.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}



