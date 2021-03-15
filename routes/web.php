<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Edit;
use App\Http\Controllers\ProductController;


/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

Route::get('/home', 'HomeController@index')->name('home');
Route::get('/', 'IndexController@index')->name('grid');

Route::get('/change-image/create', [Edit\ChangeImageController::class, 'create'])->name('change_image.create');
Route::put('/change-image', [Edit\ChangeImageController::class, 'update'])->name('change_image.put');
Route::post('/change-image', [Edit\ChangeImageController::class, 'update'])->name('change_image.post');

Route::get('/change-text/create', [Edit\EditTextController::class, 'create'])->name('text.create');
Route::put('/change-text', [Edit\EditTextController::class, 'update'])->name('text.put');
Route::post('/change-text', [Edit\EditTextController::class, 'update'])->name('text.post');

Route::get('/color-by-number/create', [Edit\ColorByNumberController::class, 'create'])->name('cbn.create');
Route::put('/color-by-number', [Edit\ColorByNumberController::class, 'update'])->name('cbn.put');
Route::post('/color-by-number', [Edit\ColorByNumberController::class, 'update'])->name('cbn.post');

Route::get('/image-library/create', [Edit\ImageLibraryController::class, 'create'])->name('imglib.create');
Route::put('/image-library', [Edit\ImageLibraryController::class, 'update'])->name('imglib.put');
Route::post('/image-library', [Edit\ImageLibraryController::class, 'update'])->name('imglib.post');

Route::get('/special-collab/create', [Edit\SpecialCollabController::class, 'create'])->name('collab.create');
Route::put('/special-collab', [Edit\SpecialCollabController::class, 'update'])->name('collab.put');
Route::post('/special-collab', [Edit\SpecialCollabController::class, 'update'])->name('collab.post');

Route::get('/{id}/edit', [Edit\ChangeImageController::class, 'edit'])->name('edit');

Route::get('/products/create', [ProductController::class, 'edit'])->name('product.create');
Route::get('/products/{sku}', [ProductController::class, 'get'])->name('product.config');
Route::get('/products', [ProductController::class, 'list'])->name('product.list');
Route::put('/products', [ProductController::class, 'update'])->name('product.put');
Route::post('/products', [ProductController::class, 'update'])->name('product.post');
Route::get('/products/{id}/edit', [ProductController::class, 'edit'])->name('product.edit');
