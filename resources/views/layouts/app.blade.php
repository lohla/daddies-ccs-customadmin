<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="UTF-8" />
        <meta http-equiv="X-UA-Compatible" content="ie=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />

        <meta name="csrf-token" content="{{ csrf_token() }}" />

        <title>{{ config('app.name', 'Daddies Board Shop') }} | @yield('title')</title>
        <!-- Favicon -->
        <link rel="icon" type="image/png" href="{{ URL::asset('/favicon.png') }}" />
        <!-- Fonts -->
        <link rel="preconnect" href="https://fonts.gstatic.com" />
        <link href="https://fonts.googleapis.com/css?family=Open+Sans:300,400,600,700" rel="stylesheet" />
        <!-- App CSS -->
        <link type="text/css" href="{{ mix('/css/app.css') }}" rel="stylesheet">
    </head>
    <body class="{{ $class ?? '' }}">
        @auth()
            <form id="logout-form" action="" method="POST" style="display: none;">
                @csrf
            </form>
        @endauth
        <div class="main-wrapper" id="app">
            @section('sidebar')
            <div class="main-sidebar" id="sticky-sidebar">
                @include('layouts.navbars.sidebar')
            </div>
            @show

            <div class="main-content container-fluid" id="main">
                <div class="row">
                    <header class="page-header col-12">
                        <h1>@yield('title')</h1>
                    </header>

                    <div class="page-content col-12">
                        @if (Session::has('error'))
                            <div class="alert alert-danger text-center" role="alert">{{ Session::get('error') }}</div>
                        @endif
                        @if (Session::has('warning'))
                            <div class="alert alert-warning text-center" role="alert">{{ Session::get('warning') }}</div>
                        @endif
                        @if (Session::has('success'))
                            <div class="alert alert-success text-center" role="alert">{{ Session::get('success') }}</div>
                        @endif
                        @if (Session::has('info'))
                            <div class="alert alert-info text-center" role="alert">{{ Session::get('info') }}</div>
                        @endif

                        @yield('content')
                    </div>

                    <div class="page-footer col-12">
                        @include('layouts.footers.footer')
                    </div>
                </div>
            </div>
        </div>

        <script src="{{ mix('/js/manifest.js') }}"></script>
        <script src="{{ mix('/js/vendor.js') }}"></script>
        <script src="{{ mix('/js/app.js') }}"></script>

        @stack('js')
    </body>
</html>
