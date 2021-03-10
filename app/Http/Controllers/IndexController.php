<?php

namespace App\Http\Controllers;

use App\Quasi;

class IndexController extends Controller
{
    /**
     * Display a listing of the users
     *
     * @return \Illuminate\View\View
     */
    public function index()
    {
        $quasi = Quasi::all();

        return view('quasi.index', ['quasi' => $quasi]);
    }
}
