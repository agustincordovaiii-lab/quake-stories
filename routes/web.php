<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\FeltReportController;
use App\Http\Controllers\QuakeController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::get('quakes', [QuakeController::class, 'index'])->name('quakes.index');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', [DashboardController::class, 'index'])->name('dashboard');

    Route::resource('reports', FeltReportController::class)
        ->only(['index', 'store', 'update', 'destroy'])
        ->parameters(['reports' => 'feltReport']);
});

require __DIR__.'/settings.php';