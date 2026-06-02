<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Property extends Model
{
    /** @use HasFactory<\Database\Factories\PropertyFactory> */
    use HasFactory;
    protected $fillable = ['title', 'description', 'price', 'address', 'user_id'];


    public function user() {
        return $this->belongsTo(User::class);
    }

    public function images() {
        return $this->hasMany(PropertyImage::class);
    }

    public function main() {
        return $this->hasOne(PropertyImage::class)->where('is_main', true);
    }
}
