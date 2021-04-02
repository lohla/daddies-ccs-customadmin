@extends('layouts.app')

@section('title', __($model->id ? 'Edit Special Collaboration' : 'Add Special Collaboration'))

@section('content')
<form method="post" action="{{ route('collab.put') }}" autocomplete="off" enctype="multipart/form-data">
    @csrf

    @if ($model->id)
        @method('post')
        <input type="hidden" name="id" value="{{ $model->id }}">
    @else
        @method('put')
    @endif

    <div class="card shadow">
        <div class="card-header border-0 d-flex justify-content-between">
            <h4 class="mb-0">{{ __('Special Collaboration Tool') }}</h4>
            <a href="{{ route('quasi') }}">&laquo; Back</a>
        </div>
        <div class="card-body container-lg">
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
                <div class="form-group col-12 col-md-4">
                    <label class="form-control-label h6">{{ __('Artboard Background Image') }}</label>
                    <div class="input-group">
                        <div class="custom-file">
                            <input type="file" name="artboard" id="input-artboard" accept="image/*"
                                   class="custom-file-input{{ $errors->has('artboard') ? ' is-invalid' : '' }}"
                                   data-preview-elem="#artboard-preview" />
                            <label class="custom-file-label" for="input-artboard">{{ __('Choose file') }}</label>
                            <div class="invalid-feedback" role="alert">{{ $errors->first('artboard') }}</div>
                        </div>
                    </div>
                    <div class="preview_image_container preview_cart_sm border p-2 mt-2">
                        <img id="artboard-preview"
                             src="{{ !empty($config['artboardImage']) ? $config['artboardImage'] : asset('images/no-preview.svg') }}"
                             alt="{{ __('Artboard Preview') }}" />
                    </div>
                </div>
                <div class="form-group col-12 col-md-4 pl-md-2">
                    <label class="form-control-label h6">{{ __('Sidebar Background Image') }}</label>
                    <div class="input-group">
                        <div class="custom-file">
                            <input type="file" name="skin" id="input-skin" accept="image/*"
                                   class="custom-file-input{{ $errors->has('skin') ? ' is-invalid' : '' }}"
                                   data-preview-elem="#skin-preview" />
                            <label class="custom-file-label" for="input-skin">{{ __('Choose file') }}</label>
                            <div class="invalid-feedback" role="alert">{{ $errors->first('skin') }}</div>
                        </div>
                    </div>
                    <div class="preview_image_container preview_cart_sm border p-2 mt-2">
                        <img id="skin-preview"
                             src="{{ !empty($config['skinImage']['main']) ? $config['skinImage']['main'] : asset('images/no-preview.svg') }}"
                             alt="{{ __('Sidebar Image Preview') }}" />
                    </div>
                </div>
                <div class="form-group col-12 col-md-4 pl-md-2">
                    <label class="form-control-label h6">{{ __('Sidebar Background Image (Mobile)') }}</label>
                    <div class="input-group">
                        <div class="custom-file">
                            <input type="file" name="skin_mobile" id="input-skin-mobile" accept="image/*"
                                   class="custom-file-input{{ $errors->has('skin_mobile') ? ' is-invalid' : '' }}"
                                   data-preview-elem="#skin-mobile-preview" />
                            <label class="custom-file-label" for="input-skin-mobile">{{ __('Choose file') }}</label>
                            <div class="invalid-feedback" role="alert">{{ $errors->first('skin_mobile') }}</div>
                        </div>
                    </div>
                    <div class="preview_image_container preview_cart_sm border p-2 mt-2">
                        <img id="skin-mobile-preview"
                             src="{{ !empty($config['skinImage']['mobile']) ? $config['skinImage']['mobile'] : asset('images/no-preview.svg') }}"
                             alt="{{ __('Sidebar Mobile Image Preview') }}" />
                    </div>
                </div>
            </div>
        </div>
        <div class="card-footer border-0 text-center">
            <button type="submit" class="btn btn-primary">{{ __('Save') }}</button>
            @if (($model->id ?? false))
                <a href="{{ route('delete', $model->id) }}" class="btn btn-link"
                   data-confirm
                   data-confirm-title="{{ __('Delete Special Collaboration?') }}"
                   data-confirm-message="{{ __('Are you sure you want to delete "' . $model->title . '"? This action cannot be undone and all data will be lost.') }}">
                    {{ __('Delete') }}
                </a>
            @endif
        </div>
    </div>
</form>
@endsection
