<?php

namespace App\Http\Controllers;

use App\Product;
use App\Quasi;

class IndexController extends Controller
{
    public function quasi()
    {
        return view('quasi.list', ['quasi' => Quasi::all()]);
    }

    public function products()
    {
        return view('product.list', ['products' => Product::all()]);
    }
}
