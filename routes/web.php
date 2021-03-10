<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Edit\ChangeImageController;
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
Route::get('/change-image/create', [ChangeImageController::class, 'create'])->name('change_image.create'); //
Route::get('/change-text/create', [ChangeImageController::class, 'create'])->name('text.create'); //
Route::get('/color-by-number/create', [ChangeImageController::class, 'create'])->name('cbn.create');
Route::get('/image-library/create', [ChangeImageController::class, 'create'])->name('imglib.create'); //
Route::get('/special-collab/create', [ChangeImageController::class, 'create'])->name('collab.create');
Route::get('/{id}/edit', [ChangeImageController::class, 'edit'])->name('edit');
