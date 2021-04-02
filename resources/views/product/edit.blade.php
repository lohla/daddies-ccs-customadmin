@extends('layouts.app')

@section('title', __(empty($product) ? 'Add Product' : 'Edit Product'))

@section('content')
<form id="product-config-form" method="post" action="{{ route(!empty($product) ? 'product.post' : 'product.put') }}" enctype="multipart/form-data" autocomplete="off">
    @csrf

    @if (!empty($product))
        @method('post')
        <input type="hidden" name="id" value="{{ $product->id }}">
    @else
        @method('put')
    @endif

    <div class="card shadow">
        <div class="card-header border-0 d-flex justify-content-between">
            <h4 class="mb-0">{{ __('Product Configuration') }}</h4>
            <a href="{{ route('products') }}">&laquo; Back</a>
        </div>
        <div class="card-body form-row">
            <div class="form-group col-12 col-lg-6 mb-4">
                <label class="form-control-label h6" for="input-sku">{{ __('Product SKU') }}<aterix class="text-danger">*</aterix></label>
                <input type="text" name="sku" id="input-sku"
                       class="form-control {{ $errors->has('sku') ? ' is-invalid' : '' }}"
                       placeholder="{{ __('SKU') }}"
                       value="{{ old('sku', $product->sku ?? '') }}"
                       required autofocus />
                <div class="invalid-feedback" role="alert">{{ $errors->first('sku') }}</div>
            </div>
            <div class="form-group col-12 col-lg-6 mb-0"></div>
            <div class="form-group col-12 col-lg-6">
                <fieldset class="card bg-light h-100 p-3">
                    <legend class="fieldset-legend text-muted">{{ __('Customization Tools') }}</legend>

                    <div class="form-group">
                        <label class="form-control-label h6 mb-1" for="quasi_canvas_type">{{ __('Canvas Type') }}</label>
                        <select name="canvas_type" id="quasi_canvas_type"
                                class="custom-select{{ $errors->has('canvas_type') ? ' is-invalid' : '' }}">
                            @foreach(\App\Product\CanvasType::getAllOptions() as $value => $label)
                                <option value="{{ $value }}" @if ($value == ($product->canvas_type ?? '')) selected @endif>
                                    {{ $label }}
                                </option>
                            @endforeach
                        </select>
                        <div class="invalid-feedback" role="alert">{{ $errors->first('canvas_type') }}</div>
                    </div>
                    <div class="form-row">
                        <div class="form-group col-12 col-md-6">
                            <label class="form-control-label h6 mb-1" for="quasi_init_direct">{{ __('Initial Direction') }}</label>
                            <select name="init_direct" id="quasi_init_direct"
                                    class="custom-select{{ $errors->has('init_direct') ? ' is-invalid' : '' }}">
                                @foreach(\App\Product\Direction::getAllOptions() as $value => $label)
                                    <option value="{{ $value }}" @if ($value == ($product->init_direct ?? '')) selected @endif>
                                        {{ $label }}
                                    </option>
                                @endforeach
                            </select>
                            <div class="invalid-feedback" role="alert">{{ $errors->first('init_direct') }}</div>
                        </div>
                        <div class="form-group col-12 col-md-6">
                            <label class="form-control-label h6 mb-1" for="quasi_init_back_color">{{ __('Initial Background Color') }}</label>
                            <input type="text" name="init_back_color" id="quasi_init_back_color"
                                   class="form-control{{ $errors->has('init_back_color') ? ' is-invalid' : '' }}"
                                   value="{{ old('init_back_color', $product->init_back_color ?? '') }}"
                                   placeholder="#ABC123" />
                            <div class="invalid-feedback" role="alert">{{ $errors->first('init_back_color') }}</div>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group col-12 col-md-6">
                            <label class="form-control-label h6 mb-1" for="quasi_show_layers_list">{{ __('Show Layers List') }}</label>
                            <select name="show_layers_list" id="quasi_show_layers_list"
                                    class="custom-select{{ $errors->has('show_layers_list') ? ' is-invalid' : '' }}">
                                <option value="1" @if (old('show_layers_list', $product->show_layers_list ?? false)) selected @endif>
                                    {{ __('Yes') }}
                                </option>
                                <option value="0" @if (!old('show_layers_list', $product->show_layers_list ?? false)) selected @endif>
                                    {{ __('No') }}
                                </option>
                            </select>
                            <div class="invalid-feedback" role="alert">{{ $errors->first('show_layers_list') }}</div>
                        </div>
                        <div class="form-group col-12 col-md-6">
                            <label class="form-control-label h6 mb-1" for="quasi_enable_background">{{ __('Enable Background Tool') }}</label>
                            <select name="enable_background" id="quasi_enable_background"
                                    class="custom-select{{ $errors->has('enable_background') ? ' is-invalid' : '' }}">
                                <option value="1" @if (old('enable_background', $product->enable_background ?? false)) selected @endif>
                                    {{ __('Yes') }}
                                </option>
                                <option value="0" @if (!old('enable_background', $product->enable_background ?? false)) selected @endif>
                                    {{ __('No') }}
                                </option>
                            </select>
                            <div class="invalid-feedback" role="alert">{{ $errors->first('enable_background') }}</div>
                        </div>
                    </div>
                    <hr />
                    <div class="form-row mt-2">
                        <div class="form-group col-12 col-md-6">
                            <label class="form-control-label h6 mb-1" for="quasi_enable_add_image">{{ __('Add Image Tool') }}</label>
                            <select name="enable_add_image" id="quasi_enable_add_image"
                                    class="custom-select{{ $errors->has('enable_add_image') ? ' is-invalid' : '' }}">
                                <option value="1" @if (old('enable_add_image', $product->enable_add_image ?? false)) selected @endif>
                                    {{ __('Enabled') }}
                                </option>
                                <option value="0" @if (!old('enable_add_image', $product->enable_add_image ?? false)) selected @endif>
                                    {{ __('Disabled') }}
                                </option>
                            </select>
                            <div class="invalid-feedback" role="alert">{{ $errors->first('enable_add_image') }}</div>
                        </div>
                        <div class="form-group col-12 col-md-6">
                            <label class="form-control-label h6 mb-1" for="quasi_enable_add_text">{{ __('Add Text Tool') }}</label>
                            <select name="enable_add_text" id="quasi_enable_add_text"
                                    class="custom-select{{ $errors->has('enable_add_text') ? ' is-invalid' : '' }}">
                                <option value="1" @if (old('enable_add_text', $product->enable_add_text ?? false)) selected @endif>
                                    {{ __('Enabled') }}
                                </option>
                                <option value="0" @if (!old('enable_add_text', $product->enable_add_text ?? false)) selected @endif>
                                    {{ __('Disabled') }}
                                </option>
                            </select>
                            <div class="invalid-feedback" role="alert">{{ $errors->first('enable_add_text') }}</div>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-control-label h6 mb-1" for="quasi_color_by_number">{{ __('Color by Number Tool') }}</label>
                        <select name="color_by_number" id="quasi_color_by_number"
                                class="custom-select{{ $errors->has('color_by_number') ? ' is-invalid' : '' }}">
                            <option value="" @if (!old('color_by_number', $product->color_by_number ?? '')) selected @endif>{{ __('Disabled') }}</option>

                            @foreach(\App\Quasi::where('type', \App\Quasi\ColorByNumber::TYPE_CODE)->orderBy('id')->get() as $q)

                                <option value="{{ $q->id }}" @if ($q->id == old('color_by_number', $product->color_by_number ?? '')) selected @endif data-base-img="{{ $q->data }}">
                                    {{ $q->title }}
                                </option>
                            @endforeach
                        </select>

                        <div class="quasi-tool-config d-flex flex-wrap justify-content-between align-items-end visually-hidden">
                            <div class="custom-control custom-checkbox mt-1">
                                <input type="checkbox" name="color_by_number_config[open]" id="color_by_number_config_open"
                                       class="custom-control-input"
                                       value="1" @if (old('color_by_number_config[open]', $product->color_by_number_config['open'] ?? false )) checked="checked" @endif />
                                <label class="custom-control-label" for="color_by_number_config_open">{{ __('Open by Default') }}</label>
                            </div>
                            <a href="#" class="configure-link text-info"><u>{{ __('Configure Color By Number') }}</u></a>
                            <div class="input-group visually-hidden">
                                <input type="number"
                                       id="color_by_number_config_x"
                                       name="color_by_number_config[x]"
                                       value="{{ old('color_by_number_config[x]', $product->color_by_number_config['x'] ?? '' ) }}"
                                       tabindex="-1" />
                                <input type="number"
                                       id="color_by_number_config_y"
                                       name="color_by_number_config[y]"
                                       value="{{ old('color_by_number_config[y]', $product->color_by_number_config['y'] ?? '' ) }}"
                                       tabindex="-1" />
                                <input type="number"
                                       id="color_by_number_config_w"
                                       name="color_by_number_config[w]"
                                       value="{{ old('color_by_number_config[w]', $product->color_by_number_config['w'] ?? '' ) }}"
                                       tabindex="-1" />
                                <input type="number"
                                       id="color_by_number_config_h"
                                       name="color_by_number_config[h]"
                                       value="{{ old('color_by_number_config[h]', $product->color_by_number_config['h'] ?? '' ) }}"
                                       tabindex="-1" />
                            </div>
                            <div class="custom-control custom-checkbox w-100 visually-hidden">
                                <input type="checkbox" name="quasi_show_preview_image_check" id="quasi_show_preview_image_check"
                                       class="custom-control-input"
                                       value="1" @if (old('quasi_show_preview_image_check', $product->quasi_show_preview_image_check ?? false )) checked="checked" @endif />
                                <label class="custom-control-label" for="quasi_show_preview_image_check">{{ __('Use as Initial Preview Image') }}</label>

                                <input type="hidden"
                                       id="quasi_preview_image"
                                       name="quasi_preview_image"
                                       value="{{ old('quasi_preview_image', $product->quasi_preview_image ?? '' ) }}" />
                            </div>
                        </div>

                        <div class="invalid-feedback" role="alert">{{ $errors->first('color_by_number') }}</strong></div>
                    </div>
                    <div class="form-group">
                        <label class="form-control-label h6 mb-1" for="quasi_image_library">{{ __('Image Library Tool') }}</label>
                        <select name="image_library" id="quasi_image_library"
                                class="custom-select{{ $errors->has('image_library') ? ' is-invalid' : '' }}">
                            <option value="" @if (!old('image_library', $product->image_library ?? '')) selected @endif>{{ __('Disabled') }}</option>

                            @foreach(\App\Quasi::where('type', \App\Quasi\ImageLibrary::TYPE_CODE)->orderBy('title')->get() as $q)

                                <option value="{{ $q->id }}" @if ($q->id == old('image_library', $product->image_library ?? ''))) selected @endif>
                                    {{ $q->title }}
                                </option>
                            @endforeach
                        </select>

                        <div class="quasi-tool-config d-flex flex-wrap justify-content-between align-items-end visually-hidden">
                            <div class="custom-control custom-checkbox mt-1">
                                <input type="checkbox" name="image_library_config[open]" id="image_library_config_open"
                                       class="custom-control-input"
                                       value="1" @if (old('image_library_config[open]', $product->image_library_config['open'] ?? false )) checked="checked" @endif />
                                <label class="custom-control-label" for="image_library_config_open">{{ __('Open by Default') }}</label>
                            </div>
                        </div>

                        <div class="invalid-feedback" role="alert">{{ $errors->first('image_library') }}</div>
                    </div>
                    <div class="form-group">
                        <label class="form-control-label h6 mb-1" for="quasi_special_collab">{{ __('Special Collaboration Tool') }}</label>
                        <select name="special_collab" id="quasi_special_collab"
                                class="custom-select{{ $errors->has('special_collab') ? ' is-invalid' : '' }}">
                            <option value="" @if (!old('special_collab', $product->special_collab ?? '')) selected @endif>{{ __('Disabled') }}</option>
                            @foreach(\App\Quasi::where('type', \App\Quasi\SpecialCollab::TYPE_CODE)->orderBy('title')->get() as $q)
                                <option value="{{ $q->id }}" @if ($q->id == old('special_collab', $product->special_collab ?? '')) selected @endif>
                                    {{ $q->title }}
                                </option>
                            @endforeach
                        </select>

                        <div class="quasi-tool-config d-flex flex-wrap justify-content-between align-items-end visually-hidden">
                            <div class="custom-control custom-checkbox mt-1">
                                <input type="checkbox" name="special_collab_config[open]" id="special_collab_config_open"
                                       class="custom-control-input"
                                       value="1" @if (old('special_collab_config[open]', $product->special_collab_config['open'] ?? false )) checked="checked" @endif />
                                <label class="custom-control-label" for="special_collab_config_open">{{ __('Open by Default') }}</label>
                            </div>
                        </div>

                        <div class="invalid-feedback" role="alert">{{ $errors->first('special_collab') }}</div>
                    </div>
                    <div class="form-group">
                        <label class="form-control-label h6 mb-1" for="quasi_change_text">{{ __('Change Text Tool') }}</label>
                        <select name="edit_text" id="quasi_change_text"
                                class="custom-select{{ $errors->has('edit_text') ? ' is-invalid' : '' }}">
                            <option value="" @if (!old('edit_text', $product->edit_text ?? '')) selected @endif>{{ __('Disabled') }}</option>
                            @foreach(\App\Quasi::where('type', \App\Quasi\EditText::TYPE_CODE)->orderBy('title')->get() as $q)
                                <option value="{{ $q->id }}" @if ($q->id == old('edit_text', $product->edit_text ?? '')) selected @endif>
                                    {{ $q->title }}
                                </option>
                            @endforeach
                        </select>

                        <div class="quasi-tool-config d-flex flex-wrap justify-content-end align-items-end visually-hidden">
                            <a href="#" class="configure-link text-info"><u>{{ __('Configure Change Text') }}</u></a>
                            <div class="input-group visually-hidden">
                                <input type="number"
                                       id="change_text_config_x"
                                       name="edit_text_config[x]"
                                       value="{{ old('edit_text_config[x]', $product->edit_text_config['x'] ?? '' ) }}"
                                       tabindex="-1" />
                                <input type="number"
                                       id="change_text_config_y"
                                       name="edit_text_config[y]"
                                       value="{{ old('edit_text_config[y]', $product->edit_text_config['y'] ?? '' ) }}"
                                       tabindex="-1" />
                                <input type="text"
                                       id="change_text_config_scale"
                                       name="edit_text_config[scale]"
                                       value="{{ old('edit_text_config[scale]', $product->edit_text_config['scale'] ?? '' ) }}"
                                       tabindex="-1" />
                            </div>
                        </div>

                        <div class="invalid-feedback" role="alert">{{ $errors->first('edit_text') }}</div>
                    </div>
                    <div class="form-group">
                        <label class="form-control-label h6 mb-1" for="quasi_change_image">{{ __('Change Image Tool') }}</label>
                        <select name="change_image" id="quasi_change_image"
                                class="custom-select{{ $errors->has('change_image') ? ' is-invalid' : '' }}">
                            <option value="" @if (!old('change_image', $product->change_image ?? '')) selected @endif>{{ __('Disabled') }}</option>
                            @foreach(\App\Quasi::where('type', \App\Quasi\ChangeImage::TYPE_CODE)->orderBy('title')->get() as $q)
                                <option value="{{ $q->id }}" @if ($q->id == old('change_image', $product->change_image ?? '')) selected @endif>
                                    {{ $q->title }}
                                </option>
                            @endforeach
                        </select>

                        <div class="quasi-tool-config d-flex flex-wrap justify-content-between align-items-end visually-hidden">
                            <div class="custom-control custom-checkbox mt-1">
                                <input type="checkbox" name="change_image_config[open]" id="change_image_config_open"
                                       class="custom-control-input"
                                       value="1" @if (old('change_image_config[open]', $product->change_image_config['open'] ?? false )) checked="checked" @endif />
                                <label class="custom-control-label" for="change_image_config_open">{{ __('Open by Default') }}</label>
                            </div>
                            <a href="#" class="configure-link text-info"><u>{{ __('Configure Change Image') }}</u></a>
                            <div class="input-group visually-hidden">
                                <input type="number"
                                       id="change_image_config_fx"
                                       name="change_image_config[fx]"
                                       value="{{ old('change_image_config[fx]', $product->change_image_config['fx'] ?? '' ) }}"
                                       tabindex="-1" />
                                <input type="number"
                                       id="change_image_config_fy"
                                       name="change_image_config[fy]"
                                       value="{{ old('change_image_config[fy]', $product->change_image_config['fy'] ?? '' ) }}"
                                       tabindex="-1" />
                                <input type="number"
                                       id="change_image_config_fw"
                                       name="change_image_config[fw]"
                                       value="{{ old('change_image_config[fw]', $product->change_image_config['fw'] ?? '' ) }}"
                                       tabindex="-1" />
                                <input type="number"
                                       id="change_image_config_fh"
                                       name="change_image_config[fh]"
                                       value="{{ old('change_image_config[fh]', $product->change_image_config['fh'] ?? '' ) }}"
                                       tabindex="-1" />
                                <input type="number"
                                       id="change_image_config_ix"
                                       name="change_image_config[ix]"
                                       value="{{ old('change_image_config[ix]', $product->change_image_config['ix'] ?? '' ) }}"
                                       tabindex="-1" />
                                <input type="number"
                                       id="change_image_config_iy"
                                       name="change_image_config[iy]"
                                       value="{{ old('change_image_config[iy]', $product->change_image_config['iy'] ?? '' ) }}"
                                       tabindex="-1" />
                                <input type="number"
                                       id="change_image_config_iw"
                                       name="change_image_config[iw]"
                                       value="{{ old('change_image_config[iw]', $product->change_image_config['iw'] ?? '' ) }}"
                                       tabindex="-1" />
                                <input type="number"
                                       id="change_image_config_ih"
                                       name="change_image_config[ih]"
                                       value="{{ old('change_image_config[ih]', $product->change_image_config['ih'] ?? '' ) }}"
                                       tabindex="-1" />
                            </div>
                        </div>

                        <div class="invalid-feedback" role="alert">{{ $errors->first('change_image') }}</div>
                    </div>
                </fieldset>
            </div>
            <div class="form-group col-12 col-lg-6">
                <fieldset class="card bg-light h-100 p-3">
                    <legend class="fieldset-legend text-muted">{{ __('Custom Top Graphic') }}</legend>

                    <div class="form-group">
                        <label class="form-control-label h6 mb-1" for="quasi_custom_top_enabled">{{ __('Enable Custom Top Graphic') }}</label>
                        <select name="custom_top_enabled" id="quasi_custom_top_enabled"
                                class="custom-select{{ $errors->has('custom_top_enabled') ? ' is-invalid' : '' }}">
                            <option value="1" @if (old('custom_top_enabled', $product->custom_top_enabled ?? false)) selected @endif>
                                {{ __('Yes') }}
                            </option>
                            <option value="0" @if (!old('custom_top_enabled', $product->custom_top_enabled ?? false)) selected @endif>
                                {{ __('No') }}
                            </option>
                        </select>
                        <div class="invalid-feedback" role="alert">{{ $errors->first('custom_top_enabled') }}</div>
                    </div>
                    <hr />
                    <div class="form-row mt-2">
                        <div class="form-group col-12 col-md-6">
                            <label class="form-control-label h6 mb-1" for="quasi_top_add_image">{{ __('Add Image Tool') }}</label>
                            <select name="custom_add_image" id="quasi_top_add_image"
                                    class="custom-select{{ $errors->has('custom_add_image') ? ' is-invalid' : '' }}">
                                <option value="1" @if (old('custom_add_image', $product->custom_add_image ?? false)) selected @endif>
                                    {{ __('Enabled') }}
                                </option>
                                <option value="0" @if (!old('custom_add_image', $product->custom_add_image ?? false)) selected @endif>
                                    {{ __('Disabled') }}
                                </option>
                            </select>
                            <div class="invalid-feedback" role="alert">{{ $errors->first('custom_add_image') }}</div>
                        </div>
                        <div class="form-group col-12 col-md-6">
                            <label class="form-control-label h6 mb-1" for="quasi_top_add_text">{{ __('Add Text Tool') }}</label>
                            <select name="custom_add_text" id="quasi_top_add_text"
                                    class="custom-select{{ $errors->has('custom_add_text') ? ' is-invalid' : '' }}">
                                <option value="1" @if (old('custom_add_text', $product->custom_add_text ?? false)) selected @endif>
                                    {{ __('Enabled') }}
                                </option>
                                <option value="0" @if (!old('custom_add_text', $product->custom_add_text ?? false)) selected @endif>
                                    {{ __('Disabled') }}
                                </option>
                            </select>
                            <div class="invalid-feedback" role="alert">{{ $errors->first('custom_add_text') }}</div>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-control-label h6 mb-1" for="quasi_top_image_library">{{ __('Image Library Tool') }}</label>
                        <select name="custom_top" id="quasi_top_image_library"
                                class="custom-select{{ $errors->has('custom_top') ? ' is-invalid' : '' }}">
                            <option value="" @if (!old('custom_top', $product->custom_top ?? '')) selected @endif>{{ __('Disabled') }}</option>
                            @foreach(\App\Quasi::where('type', \App\Quasi\ImageLibrary::TYPE_CODE)->orderBy('title')->get() as $q)
                                <option value="{{ $q->id }}" @if ($q->id == old('custom_top', $product->custom_top ?? '')) selected @endif>
                                    {{ $q->title }}
                                </option>
                            @endforeach
                        </select>

                        <div class="quasi-tool-config d-flex flex-wrap justify-content-between align-items-end visually-hidden">
                            <div class="custom-control custom-checkbox mt-1">
                                <input type="checkbox" name="custom_top_config[open]" id="custom_top_config_open"
                                       class="custom-control-input"
                                       value="1" @if (old('custom_top_config[open]', $product->custom_top_config['open'] ?? false )) checked="checked" @endif />
                                <label class="custom-control-label" for="custom_top_config_open">{{ __('Open by Default') }}</label>
                            </div>
                        </div>

                        <div class="invalid-feedback" role="alert">{{ $errors->first('custom_top') }}</div>
                    </div>
                </fieldset>
            </div>
        </div>
        <div class="card-footer border-0 text-center">
            <button type="submit" class="btn btn-primary">{{ __('Save') }}</button>
            @if (($product ?? false))
                <a href="{{ route('product.delete', $product->id) }}" class="btn btn-link"
                   data-confirm
                   data-confirm-title="{{ __('Delete Product?') }}"
                   data-confirm-message="{{ __('Are you sure you want to delete "' . $product->sku . '" product? This action cannot be undone and all data will be lost.') }}">
                    {{ __('Delete') }}
                </a>
            @endif
        </div>
    </div>
</form>
@endsection

@once
    @push('js')
        <script src="{{ asset('/js/customization_tool/bundle.js') }}"></script>
        <script type="module" src="{{ mix('/js/pages/product-config.js') }}"></script>
        <script type="text/javascript">
            (function ($) {
                $(document).ready(function () {
                    /* TODO: get 'colorByNumber', 'changeText', 'changeImage' config from the server */
                    new ProductConfigPage($('#product-config-form'), {
                        colorByNumber: {
                            '1': { 'baseImage': '/storage/customproduct/quasi/1/base.png' }
                        },
                        changeText: {
                            '33': { 'preview': '/storage/customproduct/quasi/33/preview.png' },
                            '34': { 'preview': '/storage/customproduct/quasi/34/preview.png' },
                            '48': { 'preview': '/storage/customproduct/quasi/48/preview.png' }
                        },
                        changeImage: {
                            '9': { 'framePath': '', 'image': '' },
                            '30': { 'framePath': '/storage/customproduct/quasi/30/frame.png', 'image': '/storage/customproduct/quasi/30/main.jpeg' },
                            '45': { 'framePath': '/storage/customproduct/quasi/45/frame.png', 'image': '/storage/customproduct/quasi/45/main.jpeg' }
                        },

                    });
                });
            }(jQuery));
        </script>
    @endpush
@endonce
