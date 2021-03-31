@extends('layouts.app')

@section('title', 'Customization Tools — Image Library')

@section('content')
        <div class="row">
            <div class="col-xl-8 order-xl-1">
                <div class="card bg-secondary shadow">
                    <div class="card-header bg-white border-0">
                        <div class="row align-items-center">
                            <h3 class="col-12 mb-0">{{ __('Image Library Tool') }}</h3>
                        </div>
                    </div>
                    <div class="card-body">
                        <form method="post" action="{{ route('imglib.put') }}" autocomplete="off" enctype="multipart/form-data">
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
                                    <input type="text" name="title" id="input-title" class="form-control form-control-alternative{{ $errors->has('title') ? ' is-invalid' : '' }}" placeholder="{{ __('Title') }}" value="{{ old('name', $model->title) }}" required autofocus>

                                    @if ($errors->has('title'))
                                        <span class="invalid-feedback" role="alert">
                                            <strong>{{ $errors->first('title') }}</strong>
                                        </span>
                                    @endif
                                </div>
                                <div class="form-group{{ $errors->has('items_per_row') ? ' has-danger' : '' }}">
                                    <label class="form-control-label" for="input-items_per_row">{{ __('Items per Row') }}</label>
                                    <input type="text" name="items_per_row" id="input-items_per_row" class="form-control form-control-alternative{{ $errors->has('items_per_row') ? ' is-invalid' : '' }}" value="{{ old('name', $config['sidebar']['columnsNum'] ?? '') }}">
                                    @if ($errors->has('items_per_row'))
                                        <span class="invalid-feedback" role="alert">
                                            <strong>{{ $errors->first('items_per_row') }}</strong>
                                        </span>
                                    @endif
                                </div>
                                <div class="form-group{{ $errors->has('show_info') ? ' has-danger' : '' }}">
                                    <label class="form-control-label" for="input-show_info">{{ __('Show Image Info') }}</label>
                                    <input type="checkbox" name="show_info" id="input-show_info" class="form-control form-control-alternative{{ $errors->has('show_info') ? ' is-invalid' : '' }}" value="1" @if (old('name', $config['sidebar']['showInfo'] ?? false )) checked="checked" @endif) >
                                    @if ($errors->has('items_per_row'))
                                        <span class="invalid-feedback" role="alert">
                                            <strong>{{ $errors->first('items_per_row') }}</strong>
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
