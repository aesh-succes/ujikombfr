<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Siswa extends Model
{
    use HasFactory;
    protected $fillable = [
        'nama',
        'kelas',
        'alamat',
        'telepon',
        'tempat_lahir',
        'tanggal_lahir',
        'nis',
        'email',
    ];
     public function peminjaman(): BelongsTo
    {
        return $this->belongsTo(Peminjaman::class);
    }
}