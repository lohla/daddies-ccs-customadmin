@extends('layouts.app', ['title' => __('User Profile')])

@section('content')
    @include('quasi.partials.header', [
        'title' => __('Change Text') ,
        'description' => __('Change text tool blah-blah...'),
        'class' => 'col-lg-7'
    ])

    <div class="container-fluid mt--7">
        <div class="row">
            <div class="col-xl-8 order-xl-1">
                <div class="card bg-secondary shadow">
                    <div class="card-header bg-white border-0">
                        <div class="row align-items-center">
                            <h3 class="col-12 mb-0">{{ __('Change Text Tool') }}</h3>
                        </div>
                    </div>
                    <div class="card-body">
                        <form method="post" action="{{ route('text.put') }}" autocomplete="off">
                            @csrf

                            @if ($model->id)
                                @method('post')
                                <input type="hidden" name="id" value="{{ $model->id }}">
                            @else
                                @method('put')
                            @endif

                            <h6 class="heading-small text-muted mb-4">
                                {{ __('Configuration') }}

                                @if (Session::has('error'))
                                    <p>{{ Session::get('error') }}</p>
                                @endif
                                @if (Session::has('success'))
                                    <p>{{ Session::get('success') }}</p>
                                @endif
                            </h6>

                            <div class="pl-lg-4">
                                <div class="form-group{{ $errors->has('title') ? ' has-danger' : '' }}">
                                    <label class="form-control-label" for="input-title">{{ __('Title') }}</label>
                                    <input type="text" name="title" id="input-title"
                                           class="form-control form-control-alternative{{ $errors->has('title') ? ' is-invalid' : '' }}"
                                           placeholder="Title" value="{{ old('title', $model->title) }}"
                                           required autofocus>

                                    @if ($errors->has('title'))
                                        <span class="invalid-feedback" role="alert">
                                            <strong>{{ $errors->first('title') }}</strong>
                                        </span>
                                    @endif
                                </div>
                                <div class="form-group{{ $errors->has('Image') ? ' has-danger' : '' }}">
                                    <label class="form-control-label" for="input-image">{{ __('Image') }}</label>
                                    <input type="file" name="image" id="input-main-image"
                                           class="form-control form-control-alternative{{ $errors->has('image') ? ' is-invalid' : '' }}">

                                    @if (!empty($config['image']))
                                        <img src="{{ $config['image'] }}" alt="preview" width="30" height="30"/>
                                    @endif

                                    @if ($errors->has('image'))
                                        <span class="invalid-feedback" role="alert">
                                            <strong>{{ $errors->first('image') }}</strong>
                                        </span>
                                    @endif
                                </div>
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
