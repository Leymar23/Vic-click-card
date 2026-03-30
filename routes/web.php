<?php

use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;

// ─── Public Routes ────────────────────────────────────────────────────────────
Route::inertia('/', 'home/Index')->name('home');
Route::inertia('/quienes-somos', 'home/QuienesSomos')->name('quienes-somos');
Route::inertia('/aliados', 'home/Aliados')->name('aliados');
Route::inertia('/promociones', 'home/Promociones')->name('promociones');
Route::inertia('/contacto', 'home/Contacto')->name('contacto');

// ─── Authenticated Routes ─────────────────────────────────────────────────────
Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});


require __DIR__.'/settings.php';
