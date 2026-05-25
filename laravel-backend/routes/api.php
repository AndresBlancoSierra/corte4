<?php

use App\Http\Controllers\Api\AdminAuthController;
use App\Http\Controllers\Api\SolicitudController;
use App\Http\Controllers\Api\UserManageController;
use Illuminate\Support\Facades\Route;

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/solicitudes', [SolicitudController::class, 'index']);
    Route::post('/solicitudes', [SolicitudController::class, 'store']);
    Route::get('/solicitudes/{id}', [SolicitudController::class, 'show']);
    Route::put('/solicitudes/{id}', [SolicitudController::class, 'update']);
    Route::delete('/solicitudes/{id}', [SolicitudController::class, 'destroy']);

    Route::post('/admin/logout', [AdminAuthController::class, 'logout']);

    Route::get('/admin/usuarios', [UserManageController::class, 'index']);
    Route::post('/admin/usuarios', [UserManageController::class, 'store']);
    Route::put('/admin/usuarios/{id}', [UserManageController::class, 'update']);
    Route::delete('/admin/usuarios/{id}', [UserManageController::class, 'destroy']);
});

Route::post('/solicitudes', [SolicitudController::class, 'store']);
Route::post('/admin/login', [AdminAuthController::class, 'login']);
