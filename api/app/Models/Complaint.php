<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class Complaint extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'judul',
        'deskripsi',
        'status',
        'kategori',
        'lokasi',
        'tanggal_kejadian',
        'foto_bukti',
    ];

    protected $casts = [
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    protected $appends = [
        'foto_bukti_url'
    ];

    public function user()
    {
        return $this->belongsTo(User::class, 'user_id', 'nim');
    }

    public function getFotoBuktiUrlAttribute()
    {
        if ($this->foto_bukti) {
            // Normalize Windows-style backslashes to forward slashes for URLs
            $path = str_replace('\\', '/', $this->foto_bukti);
            return Storage::url($path);
        }
        return null;
    }

    protected static function boot()
    {
        parent::boot();

        static::deleting(function ($complaint) {
            if ($complaint->foto_bukti && Storage::exists($complaint->foto_bukti)) {
                Storage::delete($complaint->foto_bukti);
            }
        });
    }
}
