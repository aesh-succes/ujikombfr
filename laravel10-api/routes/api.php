<?php
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// Controllers
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Api\KategoriController;
use App\Http\Controllers\Api\SiswaController;
use App\Http\Controllers\Api\BukuController;
use App\Http\Controllers\Api\PeminjamanController;


// Resources
Route::apiResource('/users', UserController::class);
Route::apiResource('/kategoris', KategoriController::class);
Route::apiResource('/siswas', SiswaController::class);
Route::apiResource('/bukus', BukuController::class);
Route::apiResource('/peminjamen', PeminjamanController::class);


// sanctum Auth
Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});