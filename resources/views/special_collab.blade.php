@extends('layouts.app', ['title' => __('User Profile')])

@section('content')
    @include('quasi.partials.header', [
        'title' => __('Special Collaboration') ,
        'description' => __('Special collaboration tool blah-blah...'),
        'class' => 'col-lg-7'
    ])

    <div class="container-fluid mt--7">
        <div class="row">
            <div class="col-xl-8 order-xl-1">
                <div class="card bg-secondary shadow">
                    <div class="card-header bg-white border-0">
                        <div class="row align-items-center">
                            <h3 class="col-12 mb-0">{{ __('Special Collaboration Tool') }}</h3>
                        </div>
                    </div>
                    <div class="card-body">
                        <form method="post" action="{{ route('collab.put') }}" autocomplete="off">
                            @csrf
                            @method('put')

                            <h6 class="heading-small text-muted mb-4">{{ __('Configuration') }}</h6>

                            <div class="pl-lg-4">
                                <div class="form-group{{ $errors->has('title') ? ' has-danger' : '' }}">
                                    <label class="form-control-label" for="input-title">{{ __('Title') }}</label>
                                    <input type="text" name="title" id="input-title" class="form-control form-control-alternative{{ $errors->has('title') ? ' is-invalid' : '' }}" placeholder="{{ __('Title') }}" value="{{ old('name', 'Title') }}" required autofocus>

                                    @if ($errors->has('title'))
                                        <span class="invalid-feedback" role="alert">
                                            <strong>{{ $errors->first('title') }}</strong>
                                        </span>
                                    @endif
                                </div>
                                <div class="form-group{{ $errors->has('artboard') ? ' has-danger' : '' }}">
                                    <label class="form-control-label" for="input-artboard">{{ __('Artboard Background Image') }}</label>
                                    <input type="file" name="artboard" id="input-artboard" class="form-control form-control-alternative{{ $errors->has('artboard') ? ' is-invalid' : '' }}" value="{{ old('image', 'artboard') }}" required>

                                    @if ($errors->has('artboard'))
                                        <span class="invalid-feedback" role="alert">
                                            <strong>{{ $errors->first('image') }}</strong>
                                        </span>
                                    @endif
                                </div>
                                <div class="form-group{{ $errors->has('skin') ? ' has-danger' : '' }}">
                                    <label class="form-control-label" for="input-skin">{{ __('Sidebar Background Image') }}</label>
                                    <input type="file" name="skin" id="input-skin" class="form-control form-control-alternative{{ $errors->has('skin') ? ' is-invalid' : '' }}" value="{{ old('image', 'artboard') }}" required>

                                    @if ($errors->has('artboard'))
                                        <span class="invalid-feedback" role="alert">
                                            <strong>{{ $errors->first('image') }}</strong>
                                        </span>
                                    @endif
                                </div>
                                <div class="form-group{{ $errors->has('skin_mobile') ? ' has-danger' : '' }}">
                                    <label class="form-control-label" for="input-skin_mobile">{{ __('Sidebar Background Image (Mobile)') }}</label>
                                    <input type="file" name="image" id="input-skin_mobile" class="form-control form-control-alternative{{ $errors->has('skin_mobile') ? ' is-invalid' : '' }}" value="{{ old('image', 'artboard') }}" required>

                                    @if ($errors->has('artboard'))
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
