<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class FeltReport extends Model
{
    protected $fillable = [
        'quake_id',
        'quake_place',
        'quake_mag',
        'intensity',
        'comment',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
