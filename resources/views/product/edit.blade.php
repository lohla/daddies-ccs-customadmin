@extends('layouts.app', ['title' => __('User Profile')])

@section('content')
    @include('quasi.partials.header', [
        'title' => __('Product') ,
        'description' => __('Product configuration blah-blah...'),
        'class' => 'col-lg-7'
    ])

    <div class="container-fluid mt--7">
        <div class="row">
            <div class="col-xl-8 order-xl-1">
                <div class="card bg-secondary shadow">
                    <div class="card-header bg-white border-0">
                        <div class="row align-items-center">
                            <h3 class="col-12 mb-0">{{ __('Product') }}</h3>
                        </div>
                    </div>
                    <div class="card-body">

                    @if (empty($product))
                        <form method="post" action="{{ route('product.put') }}" autocomplete="off" enctype="multipart/form-data">
                            @method('put')
                    @else
                        <form method="post" action="{{ route('product.post') }}" autocomplete="off" enctype="multipart/form-data">
                            @method('post')
                            <input type="hidden" name="id" value="{{ $product->id }}">
                    @endif

                    @csrf

                        <h6 class="heading-small text-muted mb-4">{{ __('Configuration') }}
                            @if (Session::has('error'))
                                <p>{{ Session::get('error') }}</p>
                            @endif
                            @if (Session::has('success'))
                                <p>{{ Session::get('success') }}</p>
                            @endif
                        </h6>

                        <div class="pl-lg-4">
                            <div class="form-group{{ $errors->has('sku') ? ' has-danger' : '' }}">
                                <label class="form-control-label" for="input-title">{{ __('SKU') }}</label>
                                <input type="text" name="sku" id="input-title"
                                       class="form-control form-control-alternative{{ $errors->has('sku') ? ' is-invalid' : '' }}"
                                       value="{{ old('title', $product->sku ?? '') }}"
                                       placeholder="SKU"
                                       required autofocus>

                                @if ($errors->has('sku'))
                                    <span class="invalid-feedback" role="alert">
                                        <strong>{{ $errors->first('sku') }}</strong>
                                    </span>
                                @endif
                            </div>
{{--                                <div class="form-group{{ $errors->has('Image') ? ' has-danger' : '' }}">--}}
{{--                                    <label class="form-control-label" for="input-main">{{ __('Image') }}</label>--}}
{{--                                    <input type="file" name="main" id="input-main" class="form-control form-control-alternative{{ $errors->has('image') ? ' is-invalid' : '' }}">--}}
{{--                                    @if (!empty($config['image']))--}}
{{--                                        <img src="{{ $config['image'] }}" alt="preview" width="30" height="30"/>--}}
{{--                                    @endif--}}
{{--                                    @if ($errors->has('image'))--}}
{{--                                        <span class="invalid-feedback" role="alert">--}}
{{--                                            <strong>{{ $errors->first('image') }}</strong>--}}
{{--                                        </span>--}}
{{--                                    @endif--}}
{{--                                </div>--}}
{{--                                <div class="form-group{{ $errors->has('frame') ? ' has-danger' : '' }}">--}}
{{--                                    <label class="form-control-label" for="input-frame">{{ __('Frame Image') }}</label>--}}
{{--                                    <input type="file" name="frame" id="input-frame" class="form-control form-control-alternative{{ $errors->has('frame') ? ' is-invalid' : '' }}" value="{{ old('frame', 'frame') }}">--}}
{{--                                    @if (!empty($config['framePath']))--}}
{{--                                        <img src="{{ $config['framePath'] }}" alt="preview" width="30" height="30"/>--}}
{{--                                    @endif--}}
{{--                                    @if ($errors->has('image'))--}}
{{--                                        <span class="invalid-feedback" role="alert">--}}
{{--                                            <strong>{{ $errors->first('image') }}</strong>--}}
{{--                                        </span>--}}
{{--                                    @endif--}}
{{--                                </div>--}}

                                <div class="text-center">
                                    <button type="submit" class="btn btn-success mt-4">{{ __('Save') }}</button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>

        @include('layouts.footers.auth')
    </div>
@endsection
