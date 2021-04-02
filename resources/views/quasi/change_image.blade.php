@extends('layouts.app')

@section('title', __($model->id ? 'Edit Change Image' : 'Add Change Image'))

@section('content')
<form method="post" action="{{ route('change_image.put') }}" autocomplete="off" enctype="multipart/form-data">
    @csrf

    @if ($model->id)
        @method('post')
        <input type="hidden" name="id" value="{{ $model->id }}">
    @else
        @method('put')
    @endif

    <div class="card shadow">
        <div class="card-header border-0 d-flex justify-content-between">
            <h4 class="mb-0">{{ __('Change Image Tool') }}</h4>
            <a href="{{ route('quasi') }}">&laquo; Back</a>
        </div>
        <div class="card-body container-md">
            <div class="form-row">
                <div class="form-group col-12">
                    <label class="form-control-label" for="input-title">{{ __('Title') }}<aterix class="text-danger">*</aterix></label>
                    <input type="text" name="title" id="input-title"
                           class="form-control {{ $errors->has('title') ? ' is-invalid' : '' }}"
                           value="{{ old('title', $model->title) }}"
                           placeholder="{{ __('Title') }}"
                           required
                           autofocus />
                    <div class="invalid-feedback" role="alert">{{ $errors->first('title') }}</div>
                </div>
                <div class="form-group col-12 col-md-6 pr-md-4">
                    <label class="form-control-label h6">{{ __('Image') }}<aterix class="text-danger">*</aterix></label>
                    <div class="input-group">
                        <div class="custom-file">
                            <input type="file" name="main" id="input-main-image" accept="image/*"
                                   class="custom-file-input{{ $errors->has('image') ? ' is-invalid' : '' }}"
                                   data-preview-elem="#main-image-preview" />
                            <label class="custom-file-label" for="input-main-image">{{ __('Choose file') }}</label>
                            <div class="invalid-feedback" role="alert">{{ $errors->first('image') }}</div>
                        </div>
                    </div>
                    <div class="preview_image_container preview_cart_sm border p-2 mt-2">
                        <img id="main-image-preview"
                             src="{{ !empty($config['image']) ? $config['image'] : asset('images/no-preview.svg') }}"
                             alt="{{ __('Image Preview') }}" />
                    </div>
                </div>
                <div class="form-group col-12 col-md-6 pl-md-4">
                    <label class="form-control-label h6">{{ __('Frame Image') }}<aterix class="text-danger">*</aterix></label>
                    <div class="input-group">
                        <div class="custom-file">
                            <input type="file" name="frame" id="input-frame-image" accept="image/*"
                                   class="custom-file-input{{ $errors->has('frame') ? ' is-invalid' : '' }}"
                                   data-preview-elem="#frame-image-preview" />
                            <label class="custom-file-label" for="input-frame-image">{{ __('Choose file') }}</label>
                            <div class="invalid-feedback" role="alert">{{ $errors->first('frame') }}</div>
                        </div>
                    </div>
                    <div class="preview_image_container preview_cart_sm border p-2 mt-2">
                        <img id="frame-image-preview"
                             src="{{ !empty($config['framePath']) ? $config['framePath'] : asset('images/no-preview.svg') }}"
                             alt="{{ __('Frame Preview') }}" />
                    </div>
                </div>
            </div>
        </div>
        <div class="card-footer border-0 text-center">
            <button type="submit" class="btn btn-primary">{{ __('Save') }}</button>
            @if (($model->id ?? false))
                <a href="{{ route('delete', $model->id) }}" class="btn btn-link"
                   data-confirm
                   data-confirm-title="{{ __('Delete Change Image?') }}"
                   data-confirm-message="{{ __('Are you sure you want to delete "' . $model->title . '"? This action cannot be undone and all data will be lost.') }}">
                    {{ __('Delete') }}
                </a>
            @endif
        </div>
    </div>
</form>
@endsection
