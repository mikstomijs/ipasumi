<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Property;
use App\Models\PropertyImage;
class PropertyImageController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(string $property_id)
    {

        $images = PropertyImage::where('property_id', $property_id)->get();

        return response()->json($images, 200);
    }

    public function main()
    {
        $images = PropertyImage::where('is_main', true)->get();

        return response()->json($images, 200);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
