<?php

use App\Http\Controllers\AuthController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\PropertyController;
use App\Http\Controllers\PropertyImageController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');




Route::get('/properties/main_images', [PropertyImageController::class, 'main']);

Route::get('/properties/{property_id}/images', [PropertyImageController::class, 'index']);

Route::apiResource('properties', PropertyController::class);


Route::get('/images/{path}', function (string $path) {
    $fullPath = storage_path('app/public/' . $path);

    if (!file_exists($fullPath)) {
        abort(404);
    }

    return response()->file($fullPath);
})->where('path', '.*');


Route::post('/register', [AuthController::class, 'register']);
Route::post('login', [AuthController:: class, 'login']);
Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');
Route::get('/user', [AuthController::class, 'user'])->middleware('auth:sanctum');
Route::post('properties', [PropertyController::class, 'store'])->middleware('auth:sanctum');

