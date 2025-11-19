<?php

use App\Http\Controllers\ProductController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    Route::get('/user', [UserController::class, 'index'])->name('userindex');
    Route::get('/user/create', [UserController::class, 'create'])->name('usercreate');
    Route::post('/user', [UserController::class, 'store'])->name('userstore');
    Route::get('/user/{user}/edit', [UserController::class, 'edit'])->name('useredit');
    Route::put('/user/{user}', [UserController::class, 'update'])->name('userupdate');
    Route::delete('/user/{user}', [UserController::class, 'destroy'])->name('userdestroy');

    Route::get('/produk', [ProductController::class, 'index'])->name('produkindex');
    Route::get('/produk/create', [ProductController::class, 'create'])->name('produkcreate');
    Route::post('/produk', [ProductController::class, 'store'])->name('produkstore');
    Route::get('/produk/edit/{product}', [ProductController::class, 'edit'])->name('produkedit');  // Ubah urutan
    Route::put('/produk/{product}', [ProductController::class, 'update'])->name('produkupdate');
    Route::delete('/produk/{product}', [ProductController::class, 'destroy'])->name('produkdestroy');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';