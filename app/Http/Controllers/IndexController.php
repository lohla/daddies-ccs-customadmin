<?php

namespace App\Http\Controllers;

use App\Quasi;

class IndexController extends Controller
{
    public function index()
    {
        return view('quasi.index', ['quasi' => Quasi::all()]);
    }
}
