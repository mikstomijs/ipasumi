<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PropertyImage extends Model
{

    protected $fillable = ['property_id', 'is_main', 'image_path'];

    function property() {
        return $this->belongsTo(Property::class);
    }

    protected $appends = ['image_url'];

    public function getImageUrlAttribute() {
        return config('app.url') . '/api/images/' . $this->image_path;
    }
}
