@extends('layouts.app')

@section('title', 'Customization Tools — Color by Number')

@section('content')
        <div class="row">
            <div class="col-xl-8 order-xl-1">
                <div class="card bg-secondary shadow">
                    <div class="card-header bg-white border-0">
                        <div class="row align-items-center">
                            <h3 class="col-12 mb-0">{{ __('Color by Number Tool') }}</h3>
                        </div>
                    </div>
                    <div class="card-body">
                        <form method="post" action="{{ route('cbn.put') }}" autocomplete="off" enctype="multipart/form-data">
                            @csrf

                            @if ($model->id)
                                @method('post')
                                <input type="hidden" name="id" value="{{ $model->id }}">
                            @else
                                @method('put')
                            @endif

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
                                <div class="form-group{{ $errors->has('view') ? ' has-danger' : '' }}">
                                    <label class="form-control-label" for="input-title">{{ __('View') }}</label>
                                    <select name="view" id="input-select" class="form-control form-control-alternative{{ $errors->has('view') ? ' is-invalid' : '' }}">
                                        <option value="number" selected="selected">Color by Number</option>
                                        <option value="area">Color by Area</option>
                                    </select>
                                    @if ($errors->has('view'))
                                        <span class="invalid-feedback" role="alert">
                                            <strong>{{ $errors->first('view') }}</strong>
                                        </span>
                                    @endif
                                </div>
                                <div class="form-group{{ $errors->has('areas') ? ' has-danger' : '' }}">
                                    <label class="form-control-label" for="input-areas">{{ __('Areas') }}</label>
                                    <input type="file" name="areas" id="input-areas" class="form-control form-control-alternative{{ $errors->has('areas') ? ' is-invalid' : '' }}" value="{{ old('areas', 'areas') }}" >

                                    @if ($errors->has('areas'))
                                        <span class="invalid-feedback" role="alert">
                                            <strong>{{ $errors->first('areas') }}</strong>
                                        </span>
                                    @endif
                                </div>
                                <div class="form-group{{ $errors->has('palette') ? ' has-danger' : '' }}">
                                    <label class="form-control-label" for="input-palette">{{ __('Palette') }}</label>
                                    <input type="file" name="palette" id="input-palette" class="form-control form-control-alternative{{ $errors->has('palette') ? ' is-invalid' : '' }}" value="{{ old('palette', 'palette') }}">

                                    @if ($errors->has('image'))
                                        <span class="invalid-feedback" role="alert">
                                            <strong>{{ $errors->first('image') }}</strong>
                                        </span>
                                    @endif
                                </div>
                                <div class="text-center">
                                    <button type="submit" class="btn btn-success mt-4">{{ __('Save') }}</button>
                                    @if (($model->id ?? false))
                                        <a href="{{ route('delete', $model->id) }}" class="btn btn-link mt-4">{{ __('Delete') }}</a>
                                    @endif
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
@endsection
