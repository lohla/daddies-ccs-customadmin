<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Edit;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\IndexController;
use App\Http\Controllers\ImageController;
use App\Http\Controllers\TestPageController;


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

/* Main menu pages */
Route::get('/',  [IndexController::class, 'quasi'])->name('quasi');
Route::get('/products', [IndexController::class, 'products'])->name('products');
Route::post('/image/upload', [ImageController::class, 'upload'])->name('image.upload');

/* Customization Tools */
Route::get('/change-image/create', [Edit\ChangeImageController::class, 'create'])->name('change_image.create');
Route::put('/change-image', [Edit\ChangeImageController::class, 'update'])->name('change_image.put');
Route::post('/change-image', [Edit\ChangeImageController::class, 'update'])->name('change_image.post');

Route::get('/change-text/create', [Edit\EditTextController::class, 'create'])->name('text.create');
Route::put('/change-text', [Edit\EditTextController::class, 'update'])->name('text.put');
Route::post('/change-text', [Edit\EditTextController::class, 'update'])->name('text.post');

Route::get('/color-by-number/create', [Edit\ColorByNumberController::class, 'create'])->name('cbn.create');
Route::put('/color-by-number', [Edit\ColorByNumberController::class, 'update'])->name('cbn.put');
Route::post('/color-by-number', [Edit\ColorByNumberController::class, 'update'])->name('cbn.post');
Route::get('/color-by-number/example', [Edit\ColorByNumberController::class, 'exampleAction'])->name('cbn.example');

Route::get('/image-library/create', [Edit\ImageLibraryController::class, 'create'])->name('imglib.create');
Route::put('/image-library', [Edit\ImageLibraryController::class, 'update'])->name('imglib.put');
Route::post('/image-library', [Edit\ImageLibraryController::class, 'update'])->name('imglib.post');
Route::post('/image-library/upload', [Edit\ImageLibraryController::class, 'upload'])->name('imglib.upload');

Route::get('/special-collab/create', [Edit\SpecialCollabController::class, 'create'])->name('collab.create');
Route::put('/special-collab', [Edit\SpecialCollabController::class, 'update'])->name('collab.put');
Route::post('/special-collab', [Edit\SpecialCollabController::class, 'update'])->name('collab.post');

Route::get('/patches-library/create', [Edit\PatchesLibraryController::class, 'create'])->name('patcheslib.create');
Route::put('/patches-library', [Edit\PatchesLibraryController::class, 'update'])->name('patcheslib.put');
Route::post('/patches-library', [Edit\PatchesLibraryController::class, 'update'])->name('patcheslib.post');
Route::post('/patches-library/upload', [Edit\PatchesLibraryController::class, 'upload'])->name('patcheslib.upload');

Route::get('/embroideries-library/create', [Edit\EmbroideriesLibraryController::class, 'create'])->name('embroiderieslib.create');
Route::put('/embroideries-library', [Edit\EmbroideriesLibraryController::class, 'update'])->name('embroiderieslib.put');
Route::post('/embroideries-library', [Edit\EmbroideriesLibraryController::class, 'update'])->name('embroiderieslib.post');
Route::post('/embroideries-library/upload', [Edit\EmbroideriesLibraryController::class, 'upload'])->name('embroiderieslib.upload');

Route::get('/{id}/edit', [Edit\ChangeImageController::class, 'edit'])->name('edit');
Route::get('/{id}/delete', [Edit\ChangeImageController::class, 'delete'])->name('delete');

/* Products */
Route::get('/tool-config/{sku}', [ProductController::class, 'get'])->name('product.config');
Route::get('/products/create', [ProductController::class, 'edit'])->name('product.create');
Route::put('/products', [ProductController::class, 'update'])->name('product.put');
Route::post('/products', [ProductController::class, 'update'])->name('product.post');
Route::get('/products/{id}/edit', [ProductController::class, 'edit'])->name('product.edit');
Route::get('/products/{id}/delete', [ProductController::class, 'delete'])->name('product.delete');
Route::post('/product/get-preview-config', [ProductController::class, 'getPreviewConfig'])->name('product.previewConfig');

/* Test page */
Route::get('/test', [TestPageController::class, 'view'])->name('test.page');
Route::post('/test/image/upload', [TestPageController::class, 'upload'])->name('test.page.upload');
Route::post('/test/storage/clear', [TestPageController::class, 'clearStorage'])->name('test.storage.clear');
