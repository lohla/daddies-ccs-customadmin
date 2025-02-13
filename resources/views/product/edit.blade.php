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
        <div class="card-body">
            <!-- Product SKU -->
            <div class="form-row">
                <div class="form-group col-12 col-lg-6 mb-4">
                    <label class="form-control-label h6" for="input-sku">{{ __('Product SKU') }}<aterix class="text-danger">*</aterix></label>
                    <input type="text" name="sku" id="input-sku"
                           class="form-control {{ $errors->has('sku') ? ' is-invalid' : '' }}"
                           placeholder="{{ __('SKU') }}"
                           value="{{ old('sku', $product->sku ?? '') }}"
                           required autofocus />
                    <div class="invalid-feedback" role="alert">{{ $errors->first('sku') }}</div>
                </div>
            </div>

            <ul class="nav nav-tabs" id="config-tabs" role="tablist">
                <li class="nav-item mr-1" role="presentation">
                    <button class="nav-link active" id="quasi-tab" data-toggle="tab" data-target="#quasi" type="button" role="tab" aria-controls="quasi" aria-selected="true">Quasi</button>
                </li>
                <li class="nav-item mr-1" role="presentation">
                    <button class="nav-link" id="top-graphic-tab" data-toggle="tab" data-target="#top-graphic" type="button" role="tab" aria-controls="top-graphic" aria-selected="false">Top Graphic</button>
                </li>
                <li class="nav-item mr-1" role="presentation">
                    <button class="nav-link" id="patches-tab" data-toggle="tab" data-target="#patches" type="button" role="tab" aria-controls="patches" aria-selected="false">Patches</button>
                </li>
                <li class="nav-item" role="presentation">
                    <button class="nav-link" id="embroidery-tab" data-toggle="tab" data-target="#embroidery" type="button" role="tab" aria-controls="embroidery" aria-selected="false">Embroidery</button>
                </li>
            </ul>
            <div class="tab-content border" id="config-tabs-content">

                <!-- Custom Tool -->
                <div class="tab-pane fade bg-light h-100 p-3 show active" id="quasi" role="tabpanel" aria-labelledby="quasi-tab">
                    <fieldset class="form-row">
                        <legend class="fieldset-legend mb-3">{{ __('Customization Tool') }}</legend>

                        <div class="form-group col-12 col-lg-6 pr-lg-5">
                            <div class="form-row">
                                <div class="form-group col-12 col-md-12 mb-1">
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
                                <div class="form-group col-12 col-md-12">
                                    <div class="custom-control custom-checkbox">
                                        <input type="checkbox" name="export_with_background" id="quasi_export_with_background"
                                               class="custom-control-input"
                                               value="1" @if (old('export_with_background', $product->export_with_background ?? false )) checked="checked" @endif />
                                        <label class="custom-control-label" for="quasi_export_with_background">{{ __('Export Result with Background') }}</label>
                                    </div>
                                    <div class="invalid-feedback" role="alert">{{ $errors->first('export_with_background') }}</div>
                                </div>
                            </div>
                            <hr />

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
                        </div>

                        <div class="form-group col-12 col-lg-6">
                            <div class="form-row">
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
                                <select name="color_by_number[type]" id="quasi_color_by_number"
                                        class="custom-select{{ $errors->has('color_by_number') ? ' is-invalid' : '' }}">
                                    <option value="" @if (!old('color_by_number', $product->color_by_number['type'] ?? '')) selected @endif>{{ __('Disabled') }}</option>

                                    @foreach(\App\Quasi::where('type', \App\Quasi\ColorByNumber::TYPE_CODE)->orderBy('id')->get() as $q)

                                        <option value="{{ $q->id }}" @if ($q->id == old('color_by_number[type]', $product->color_by_number['type'] ?? '')) selected @endif data-base-img="{{ $q->data }}">
                                            {{ $q->title }}
                                        </option>
                                    @endforeach
                                </select>

                                <div class="quasi-tool-config d-flex flex-wrap justify-content-between align-items-end visually-hidden">
                                    <div class="custom-control custom-checkbox mt-1">
                                        <input type="checkbox" name="color_by_number[open]" id="color_by_number_open"
                                               class="custom-control-input"
                                               value="1" @if (old('color_by_number[open]', $product->color_by_number['open'] ?? false )) checked="checked" @endif />
                                        <label class="custom-control-label" for="color_by_number_open">{{ __('Open by Default') }}</label>
                                    </div>
                                    <a href="#" class="configure-link text-info"><u>{{ __('Configure Color By Number') }}</u></a>
                                    <div class="input-group visually-hidden">
                                        <input type="number"
                                               id="color_by_number_x"
                                               name="color_by_number[x]"
                                               value="{{ old('color_by_number[x]', $product->color_by_number['x'] ?? '' ) }}"
                                               tabindex="-1" />
                                        <input type="number"
                                               id="color_by_number_y"
                                               name="color_by_number[y]"
                                               value="{{ old('color_by_number[y]', $product->color_by_number['y'] ?? '' ) }}"
                                               tabindex="-1" />
                                        <input type="number"
                                               id="color_by_number_w"
                                               name="color_by_number[w]"
                                               value="{{ old('color_by_number[w]', $product->color_by_number['w'] ?? '' ) }}"
                                               tabindex="-1" />
                                        <input type="number"
                                               id="color_by_number_h"
                                               name="color_by_number[h]"
                                               value="{{ old('color_by_number[h]', $product->color_by_number['h'] ?? '' ) }}"
                                               tabindex="-1" />
                                    </div>
                                    <div class="custom-control custom-checkbox w-100 visually-hidden">
                                        <input type="hidden" name="show_preview_image" value="0"/>
                                        <input type="checkbox" name="show_preview_image" id="quasi_show_preview_image_check"
                                               class="custom-control-input"
                                               value="1" @if (old('show_preview_image', $product->show_preview_image ?? false )) checked="checked" @endif />
                                        <label class="custom-control-label" for="quasi_show_preview_image_check">{{ __('Use as Initial Preview Image') }}</label>

                                        <input type="hidden"
                                               id="quasi_preview_image"
                                               name="preview_image"
                                               value="{{ old('preview_image', $product->preview_image ?? '' ) }}" />
                                    </div>
                                </div>

                                <div class="invalid-feedback" role="alert">{{ $errors->first('color_by_number') }}</strong></div>
                            </div>
                            <div class="form-group">
                                <label class="form-control-label h6 mb-1" for="quasi_image_library">{{ __('Image Library Tool') }}</label>
                                <select name="image_library[type]" id="quasi_image_library"
                                        class="custom-select{{ $errors->has('image_library') ? ' is-invalid' : '' }}">
                                    <option value="" @if (!old('image_library[type]', $product->image_library['type'] ?? '')) selected @endif>{{ __('Disabled') }}</option>

                                    @foreach(\App\Quasi::where('type', \App\Quasi\ImageLibrary::TYPE_CODE)->orderBy('title')->get() as $q)

                                        <option value="{{ $q->id }}" @if ($q->id == old('image_library[type]', $product->image_library['type'] ?? ''))) selected @endif>
                                            {{ $q->title }}
                                        </option>
                                    @endforeach
                                </select>

                                <div class="quasi-tool-config d-flex flex-wrap justify-content-between align-items-end visually-hidden">
                                    <div class="custom-control custom-checkbox mt-1">
                                        <input type="checkbox" name="image_library[open]" id="image_library_open"
                                               class="custom-control-input"
                                               value="1" @if (old('image_library[open]', $product->image_library['open'] ?? false )) checked="checked" @endif />
                                        <label class="custom-control-label" for="image_library_open">{{ __('Open by Default') }}</label>
                                    </div>
                                </div>

                                <div class="invalid-feedback" role="alert">{{ $errors->first('image_library') }}</div>
                            </div>
                            <div class="form-group">
                                <label class="form-control-label h6 mb-1" for="quasi_special_collab">{{ __('Special Collaboration Tool') }}</label>
                                <select name="special_collab[type]" id="quasi_special_collab"
                                        class="custom-select{{ $errors->has('special_collab') ? ' is-invalid' : '' }}">
                                    <option value="" @if (!old('special_collab[type]', $product->special_collab['type'] ?? '')) selected @endif>{{ __('Disabled') }}</option>
                                    @foreach(\App\Quasi::where('type', \App\Quasi\SpecialCollab::TYPE_CODE)->orderBy('title')->get() as $q)
                                        <option value="{{ $q->id }}" @if ($q->id == old('special_collab[type]', $product->special_collab['type'] ?? '')) selected @endif>
                                            {{ $q->title }}
                                        </option>
                                    @endforeach
                                </select>
                                <div class="invalid-feedback" role="alert">{{ $errors->first('special_collab') }}</div>
                            </div>
                            <div class="form-group">
                                <label class="form-control-label h6 mb-1" for="quasi_change_text">{{ __('Change Text Tool') }}</label>
                                <select name="edit_text[type]" id="quasi_change_text"
                                        class="custom-select{{ $errors->has('edit_text') ? ' is-invalid' : '' }}">
                                    <option value="" @if (!old('edit_text[type]', $product->edit_text['type'] ?? '')) selected @endif>{{ __('Disabled') }}</option>
                                    @foreach(\App\Quasi::where('type', \App\Quasi\EditText::TYPE_CODE)->orderBy('title')->get() as $q)
                                        <option value="{{ $q->id }}" @if ($q->id == old('edit_text[type]', $product->edit_text['type'] ?? '')) selected @endif>
                                            {{ $q->title }}
                                        </option>
                                    @endforeach
                                </select>

                                <div class="quasi-tool-config d-flex flex-wrap justify-content-end align-items-end visually-hidden">
                                    <a href="#" class="configure-link text-info"><u>{{ __('Configure Change Text') }}</u></a>
                                    <div class="input-group visually-hidden">
                                        <input type="number"
                                               id="change_text_x"
                                               name="edit_text[x]"
                                               value="{{ old('edit_text[x]', $product->edit_text['x'] ?? '' ) }}"
                                               tabindex="-1" />
                                        <input type="number"
                                               id="change_text_y"
                                               name="edit_text[y]"
                                               value="{{ old('edit_text[y]', $product->edit_text['y'] ?? '' ) }}"
                                               tabindex="-1" />
                                        <input type="text"
                                               id="change_text_scale"
                                               name="edit_text[scale]"
                                               value="{{ old('edit_text[scale]', $product->edit_text['scale'] ?? '' ) }}"
                                               tabindex="-1" />
                                    </div>
                                </div>

                                <div class="invalid-feedback" role="alert">{{ $errors->first('edit_text') }}</div>
                            </div>
                            <div class="form-group">
                                <label class="form-control-label h6 mb-1" for="quasi_change_image">{{ __('Change Image Tool') }}</label>
                                <select name="change_image[type]" id="quasi_change_image"
                                        class="custom-select{{ $errors->has('change_image') ? ' is-invalid' : '' }}">
                                    <option value="" @if (!old('change_image[type]', $product->change_image['type'] ?? '')) selected @endif>{{ __('Disabled') }}</option>
                                    @foreach(\App\Quasi::where('type', \App\Quasi\ChangeImage::TYPE_CODE)->orderBy('title')->get() as $q)
                                        <option value="{{ $q->id }}" @if ($q->id == old('change_image[type]', $product->change_image['type'] ?? '')) selected @endif>
                                            {{ $q->title }}
                                        </option>
                                    @endforeach
                                </select>

                                <div class="quasi-tool-config d-flex flex-wrap justify-content-between align-items-end visually-hidden">
                                    <div class="custom-control custom-checkbox mt-1">
                                        <input type="checkbox" name="change_image[open]" id="change_image_open"
                                               class="custom-control-input"
                                               value="1" @if (old('change_image[open]', $product->change_image['open'] ?? false )) checked="checked" @endif />
                                        <label class="custom-control-label" for="change_image_open">{{ __('Open by Default') }}</label>
                                    </div>
                                    <a href="#" class="configure-link text-info"><u>{{ __('Configure Change Image') }}</u></a>
                                    <div class="input-group visually-hidden">
                                        <input type="number"
                                               id="change_image_fx"
                                               name="change_image[fx]"
                                               value="{{ old('change_image[fx]', $product->change_image['fx'] ?? '' ) }}"
                                               tabindex="-1" />
                                        <input type="number"
                                               id="change_image_fy"
                                               name="change_image[fy]"
                                               value="{{ old('change_image[fy]', $product->change_image['fy'] ?? '' ) }}"
                                               tabindex="-1" />
                                        <input type="number"
                                               id="change_image_fw"
                                               name="change_image[fw]"
                                               value="{{ old('change_image[fw]', $product->change_image['fw'] ?? '' ) }}"
                                               tabindex="-1" />
                                        <input type="number"
                                               id="change_image_fh"
                                               name="change_image[fh]"
                                               value="{{ old('change_image[fh]', $product->change_image['fh'] ?? '' ) }}"
                                               tabindex="-1" />
                                        <input type="number"
                                               id="change_image_ix"
                                               name="change_image[ix]"
                                               value="{{ old('change_image[ix]', $product->change_image['ix'] ?? '' ) }}"
                                               tabindex="-1" />
                                        <input type="number"
                                               id="change_image_iy"
                                               name="change_image[iy]"
                                               value="{{ old('change_image[iy]', $product->change_image['iy'] ?? '' ) }}"
                                               tabindex="-1" />
                                        <input type="number"
                                               id="change_image_iw"
                                               name="change_image[iw]"
                                               value="{{ old('change_image[iw]', $product->change_image['iw'] ?? '' ) }}"
                                               tabindex="-1" />
                                        <input type="number"
                                               id="change_image_ih"
                                               name="change_image[ih]"
                                               value="{{ old('change_image[ih]', $product->change_image['ih'] ?? '' ) }}"
                                               tabindex="-1" />
                                    </div>
                                </div>

                                <div class="invalid-feedback" role="alert">{{ $errors->first('change_image') }}</div>
                            </div>
                            <div class="form-group">
                            <label class="form-control-label h6 mb-1" for="quasi_ai_image">{{ __('DALL·E AI Image Tool') }}</label>
                            <select name="ai_image[enabled]" id="quasi_ai_image"
                                    class="custom-select{{ $errors->has('ai_image') ? ' is-invalid' : '' }}">
                                <option value="1" @if (old('ai_image[enabled]', $product->ai_image['enabled'] ?? false)) selected @endif>
                                    {{ __('Enabled') }}
                                </option>
                                <option value="" @if (!old('ai_image[enabled]', $product->ai_image['enabled'] ?? false)) selected @endif>
                                    {{ __('Disabled') }}
                                </option>
                            </select>

                            <div class="quasi-tool-config d-flex flex-wrap justify-content-between align-items-end visually-hidden">
                                <div class="custom-control custom-checkbox mt-1">
                                    <input type="checkbox" name="ai_image[open]" id="ai_image_open"
                                           class="custom-control-input"
                                           value="1" @if (old('ai_image[open]', $product->ai_image['open'] ?? false )) checked="checked" @endif />
                                    <label class="custom-control-label" for="ai_image_open">{{ __('Open by Default') }}</label>
                                </div>
                            </div>

                            <div class="invalid-feedback" role="alert">{{ $errors->first('ai_image') }}</div>
                        </div>
                        </div>

                        <div class="form-row col-6 mt-3 justify-content-center">
                            <a href="#" class="show-preview-btn btn btn-outline-dark w-50" type="button" data-tool-type="main">
                                <span class="spinner-border spinner-border-sm mr-1 d-none" role="status" aria-hidden="true"></span>
                                {{ __('Preview') }}
                            </a>
                        </div>
                    </fieldset>
                </div>

                <!-- Top Graphic -->
                <div class="tab-pane fade bg-light h-100 p-3" id="top-graphic" role="tabpanel" aria-labelledby="top-graphic-tab">
                    <fieldset class="form-row">
                        <legend class="fieldset-legend mb-3">{{ __('Custom Top Graphic') }}</legend>

                        <div class="form-group col-12 col-lg-6">
                            <div class="quasi_custom_top_enabled mb-3">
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
                            <div class="quasi_top_add_image mt-3">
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

                            <div class="quasi_top_add_text mt-3">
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

                            <div class="quasi_top_image_library mt-3">
                                <label class="form-control-label h6 mb-1" for="quasi_top_image_library">{{ __('Image Library Tool') }}</label>
                                <select name="custom_top[type]" id="quasi_top_image_library"
                                        class="custom-select{{ $errors->has('custom_top') ? ' is-invalid' : '' }}">
                                    <option value="" @if (!old('custom_top[type]', $product->custom_top['type'] ?? '')) selected @endif>{{ __('Disabled') }}</option>
                                    @foreach(\App\Quasi::where('type', \App\Quasi\ImageLibrary::TYPE_CODE)->orderBy('title')->get() as $q)
                                        <option value="{{ $q->id }}" @if ($q->id == old('custom_top[type]', $product->custom_top['type'] ?? '')) selected @endif>
                                            {{ $q->title }}
                                        </option>
                                    @endforeach
                                </select>

                                <div class="quasi-tool-config d-flex flex-wrap justify-content-between align-items-end visually-hidden">
                                    <div class="custom-control custom-checkbox mt-1">
                                        <input type="checkbox" name="custom_top[open]" id="custom_top_open"
                                               class="custom-control-input"
                                               value="1" @if (old('custom_top[open]', $product->custom_top['open'] ?? false )) checked="checked" @endif />
                                        <label class="custom-control-label" for="custom_top_open">{{ __('Open by Default') }}</label>
                                    </div>
                                </div>

                                <div class="invalid-feedback" role="alert">{{ $errors->first('custom_top') }}</div>
                            </div>

                            <div class="quasi_top_ai_image mt-3">
                                <label class="form-control-label h6 mb-1" for="custom_top_ai_image">{{ __('DALL·E AI Image Tool') }}</label>
                                <select name="custom_top_ai_image[enabled]" id="custom_top_ai_image"
                                        class="custom-select{{ $errors->has('custom_top_ai_image') ? ' is-invalid' : '' }}">
                                    <option value="1" @if (old('custom_top_ai_image[enabled]', $product->custom_top_ai_image['enabled'] ?? false)) selected @endif>
                                        {{ __('Enabled') }}
                                    </option>
                                    <option value="" @if (!old('custom_top_ai_image[enabled]', $product->custom_top_ai_image['enabled'] ?? false)) selected @endif>
                                        {{ __('Disabled') }}
                                    </option>
                                </select>

                                <div class="quasi-tool-config d-flex flex-wrap justify-content-between align-items-end visually-hidden">
                                    <div class="custom-control custom-checkbox mt-1">
                                        <input type="checkbox" name="custom_top_ai_image[open]" id="custom_top_ai_image_open"
                                               class="custom-control-input"
                                               value="1" @if (old('custom_top_ai_image[open]', $product->custom_top_ai_image['open'] ?? false )) checked="checked" @endif />
                                        <label class="custom-control-label" for="custom_top_ai_image_open">{{ __('Open by Default') }}</label>
                                    </div>
                                </div>

                                <div class="invalid-feedback" role="alert">{{ $errors->first('custom_top_ai_image') }}</div>
                            </div>

                            <div class="form-row col-12 mt-4 justify-content-center">
                                <a href="#" class="show-preview-btn btn btn-outline-dark w-50" type="button" data-tool-type="top-graphic">
                                    <span class="spinner-border spinner-border-sm mr-1 d-none" role="status" aria-hidden="true"></span>
                                    {{ __('Preview') }}
                                </a>
                            </div>
                        </div>
                    </fieldset>
                </div>

                <!-- Patches -->
                <div class="tab-pane fade bg-light h-100 p-3" id="patches" role="tabpanel" aria-labelledby="patches-tab">
                    <fieldset class="form-row">
                        <legend class="fieldset-legend mb-3">{{ __('Custom Patches') }}</legend>

                        <div class="form-group col-12 col-lg-6">
                            <div class="patches_enabled">
                                <label class="form-control-label h6 mb-1" for="patches_enabled">{{ __('Enable Custom Patches') }}</label>
                                <select name="patches_enabled" id="patches_enabled"
                                        class="custom-select{{ $errors->has('patches_enabled') ? ' is-invalid' : '' }}">
                                    <option value="1" @if (old('patches_enabled', $product->patches_enabled ?? false)) selected @endif>
                                        {{ __('Yes') }}
                                    </option>
                                    <option value="0" @if (!old('patches_enabled', $product->patches_enabled ?? false)) selected @endif>
                                        {{ __('No') }}
                                    </option>
                                </select>
                                <div class="invalid-feedback" role="alert">{{ $errors->first('patches_enabled') }}</div>
                            </div>
                            <div class="patches_canvas_type mt-2 mb-3">
                                <label class="form-control-label h6 mb-1" for="patches_canvas_type">{{ __('Patches Canvas Type') }}</label>
                                <select name="patches_canvas_type" id="patches_canvas_type"
                                        class="custom-select{{ $errors->has('patches_canvas_type') ? ' is-invalid' : '' }}">
                                    @foreach(\App\Product\PatchesCanvasType::getAllOptions() as $value => $label)
                                        <option value="{{ $value }}" @if ($value == ($product->patches_canvas_type ?? '')) selected @endif>
                                            {{ $label }}
                                        </option>
                                    @endforeach
                                </select>
                                <div class="invalid-feedback" role="alert">{{ $errors->first('patches_canvas_type') }}</div>
                            </div>
                            <hr />

                            <div class="patches_enable_background mt-3">
                                <label class="form-control-label h6 mb-1" for="patches_enable_background">{{ __('Enable Background Tool') }}</label>
                                <select name="patches_enable_background" id="patches_enable_background"
                                        class="custom-select{{ $errors->has('patches_enable_background') ? ' is-invalid' : '' }}">
                                    <option value="1" @if (old('patches_enable_background', $product->patches_enable_background ?? false)) selected @endif>
                                        {{ __('Yes') }}
                                    </option>
                                    <option value="0" @if (!old('patches_enable_background', $product->patches_enable_background ?? false)) selected @endif>
                                        {{ __('No') }}
                                    </option>
                                </select>
                                <div class="invalid-feedback" role="alert">{{ $errors->first('patches_enable_background') }}</div>
                            </div>
                            <div class="patches_custom_tool mt-3">
                                <label class="form-control-label h6 mb-1" for="patches_custom_tool">{{ __('Custom Patch Tool') }}</label>
                                <select name="patches_enable_custom_tool" id="patches_custom_tool"
                                        class="custom-select{{ $errors->has('patches_enable_custom_tool') ? ' is-invalid' : '' }}">
                                    <option value="1" @if (old('patches_enable_custom_tool', $product->patches_enable_custom_tool ?? false)) selected @endif>
                                        {{ __('Enabled') }}
                                    </option>
                                    <option value="0" @if (!old('patches_enable_custom_tool', $product->patches_enable_custom_tool ?? false)) selected @endif>
                                        {{ __('Disabled') }}
                                    </option>
                                </select>
                                <div class="invalid-feedback" role="alert">{{ $errors->first('patches_enable_custom_tool') }}</div>
                            </div>
                            <div class="patches_library_tool mt-3">
                                <label class="form-control-label h6 mb-1" for="patches_library_tool">{{ __('Premade Patches Tool') }}</label>
                                <select name="patches_library_tool[type]" id="patches_library_tool"
                                        class="custom-select{{ $errors->has('patches_library_tool') ? ' is-invalid' : '' }}">
                                    <option value="" @if (!old('patches_library_tool[type]', $product->patches_library_tool['type'] ?? '')) selected @endif>{{ __('Disabled') }}</option>
                                    @foreach(\App\Quasi::where('type', \App\Quasi\PatchesLibrary::TYPE_CODE)->orderBy('title')->get() as $q)
                                        <option value="{{ $q->id }}" @if ($q->id == old('patches_library_tool[type]', $product->patches_library_tool['type'] ?? '')) selected @endif>
                                            {{ $q->title }}
                                        </option>
                                    @endforeach
                                </select>

                                <div class="quasi-tool-config d-flex flex-wrap justify-content-between align-items-end visually-hidden">
                                    <div class="custom-control custom-checkbox mt-1">
                                        <input type="checkbox" name="patches_library_tool[open]" id="patches_library_tool_open"
                                               class="custom-control-input"
                                               value="1" @if (old('patches_library_tool[open]', $product->patches_library_tool['open'] ?? false )) checked="checked" @endif />
                                        <label class="custom-control-label" for="patches_library_tool_open">{{ __('Open by Default') }}</label>
                                    </div>
                                </div>

                                <div class="invalid-feedback" role="alert">{{ $errors->first('patches_library_tool') }}</div>
                            </div>
                        </div>
                    </fieldset>
                </div>

                <!-- Embroidery -->
                <div class="tab-pane fade bg-light h-100 p-3" id="embroidery" role="tabpanel" aria-labelledby="embroidery-tab">
                    <fieldset class="form-row">
                        <legend class="fieldset-legend mb-3">{{ __('Embroidery Tool') }}</legend>

                        <div class="form-group col-12 col-lg-6 pr-lg-5">
                            <div class="embroidery_enabled">
                                <label class="form-control-label h6 mb-1" for="embroidery_enabled">{{ __('Enable Embroidery Tool') }}</label>
                                <select name="embroidery_enabled" id="embroidery_enabled"
                                        class="custom-select{{ $errors->has('embroidery_enabled') ? ' is-invalid' : '' }}">
                                    <option value="1" @if (old('embroidery_enabled', $product->embroidery_enabled ?? false)) selected @endif>
                                        {{ __('Yes') }}
                                    </option>
                                    <option value="0" @if (!old('embroidery_enabled', $product->embroidery_enabled ?? false)) selected @endif>
                                        {{ __('No') }}
                                    </option>
                                </select>
                                <div class="invalid-feedback" role="alert">{{ $errors->first('embroidery_enabled') }}</div>
                            </div>
                            <div class="embroidery_canvas_type mt-2 mb-1">
                                <label class="form-control-label h6 mb-1" for="embroidery_canvas_type">{{ __('Embroidery Canvas Type') }}</label>
                                <select name="embroidery_canvas_type" id="embroidery_canvas_type"
                                        class="custom-select{{ $errors->has('embroidery_canvas_type') ? ' is-invalid' : '' }}">
                                    @foreach(\App\Product\EmbroideryCanvasType::getAllOptions() as $value => $label)
                                        <option value="{{ $value }}" @if ($value == ($product->embroidery_canvas_type ?? '')) selected @endif>
                                            {{ $label }}
                                        </option>
                                    @endforeach
                                </select>
                                <div class="invalid-feedback" role="alert">{{ $errors->first('embroidery_canvas_type') }}</div>
                            </div>
                            <div class="embroidery_export_with_bg mb-3">
                                <div class="custom-control custom-checkbox">
                                    <input type="checkbox"
                                           name="embroidery_export_with_bg"
                                           id="embroidery_export_with_bg"
                                           class="custom-control-input"
                                           value="1" @if (old('embroidery_export_with_bg', $product->embroidery_export_with_bg ?? false )) checked="checked" @endif />
                                    <label class="custom-control-label" for="embroidery_export_with_bg">{{ __('Export Result with Background') }}</label>
                                </div>
                                <div class="invalid-feedback" role="alert">{{ $errors->first('embroidery_export_with_bg') }}</div>
                            </div>
                            <hr />
                            <div class="embroidery_enable_background mt-3">
                                <label class="form-control-label h6 mb-1" for="embroidery_enable_background">{{ __('Enable Background Tool') }}</label>
                                <select name="embroidery_enable_background" id="embroidery_enable_background"
                                        class="custom-select{{ $errors->has('embroidery_enable_background') ? ' is-invalid' : '' }}">
                                    <option value="1" @if (old('embroidery_enable_background', $product->embroidery_enable_background ?? false)) selected @endif>
                                        {{ __('Yes') }}
                                    </option>
                                    <option value="0" @if (!old('embroidery_enable_background', $product->embroidery_enable_background ?? false)) selected @endif>
                                        {{ __('No') }}
                                    </option>
                                </select>
                                <div class="invalid-feedback" role="alert">{{ $errors->first('embroidery_enable_background') }}</div>
                            </div>
                            <div class="embroidery_text_tool mt-3">
                                <label class="form-control-label h6 mb-1" for="embroidery_text_tool">{{ __('Add Text Tool') }}</label>
                                <select name="embroidery_text_tool[enabled]" id="embroidery_text_tool"
                                        class="custom-select{{ $errors->has('embroidery_text_tool') ? ' is-invalid' : '' }}">

                                    <option value="" @if (!old('embroidery_text_tool[enabled]', $product->embroidery_text_tool['enabled'] ?? false)) selected @endif>
                                        {{ __('Disabled') }}
                                    </option>
                                    <option value="1" @if (old('embroidery_text_tool[enabled]', $product->embroidery_text_tool['enabled'] ?? false)) selected @endif>
                                        {{ __('Enabled') }}
                                    </option>
                                </select>

                                <div class="quasi-tool-config d-flex flex-wrap justify-content-between align-items-end visually-hidden">
                                    <div class="custom-control custom-checkbox mt-1">
                                        <input type="checkbox" name="embroidery_text_tool[open]" id="embroidery_text_tool_open"
                                               class="custom-control-input"
                                               value="1" @if (old('embroidery_text_tool[open]', $product->embroidery_text_tool['open'] ?? false )) checked="checked" @endif />
                                        <label class="custom-control-label" for="embroidery_text_tool_open">{{ __('Open by Default') }}</label>
                                    </div>
                                </div>

                                <div class="invalid-feedback" role="alert">{{ $errors->first('embroidery_text_tool') }}</div>
                            </div>
                            <div class="embroidery_icons_tool mt-3">
                                <label class="form-control-label h6 mb-1" for="embroidery_icons_tool">{{ __('Add Icon Tool') }}</label>
                                <select name="embroidery_icons_tool[type]" id="embroidery_icons_tool"
                                        class="custom-select{{ $errors->has('embroidery_icons_tool') ? ' is-invalid' : '' }}">
                                    <option value="" @if (!old('embroidery_icons_tool[type]', $product->embroidery_icons_tool['type'] ?? '')) selected @endif>{{ __('Disabled') }}</option>
                                    @foreach(\App\Quasi::where('type', \App\Quasi\EmbroideriesLibrary::TYPE_CODE)->orderBy('title')->get() as $q)
                                        <option value="{{ $q->id }}" @if ($q->id == old('embroidery_icons_tool[type]', $product->embroidery_icons_tool['type'] ?? '')) selected @endif>
                                            {{ $q->title }}
                                        </option>
                                    @endforeach
                                </select>

                                <div class="quasi-tool-config d-flex flex-wrap justify-content-between align-items-end visually-hidden">
                                    <div class="custom-control custom-checkbox mt-1">
                                        <input type="checkbox" name="embroidery_icons_tool[open]" id="embroidery_icons_tool_open"
                                               class="custom-control-input"
                                               value="1" @if (old('embroidery_icons_tool[open]', $product->embroidery_icons_tool['open'] ?? false )) checked="checked" @endif />
                                        <label class="custom-control-label" for="embroidery_icons_tool_open">{{ __('Open by Default') }}</label>
                                    </div>
                                </div>

                                <div class="invalid-feedback" role="alert">{{ $errors->first('embroidery_icons_tool') }}</div>
                            </div>
                        </div>
                        <div class="form-group col-12 col-lg-6">
                            <div class="embroidery_colors">
                                <label class="form-control-label h6">{{ __('Color Palette') }}</label>
                                <table id="embroidery-colors-table" class="table{{ $errors->has('embroidery_colors') ? ' is-invalid' : '' }}">
                                    <thead class="thead-light">
                                    <tr>
                                        <th scope="col">{{ __('Title') }}</th>
                                        <th scope="col" width="25%">{{ __('Color Code') }}</th>
                                        <th scope="col" width="15%">{{ __('Sort Order') }}</th>
                                        <th scope="col" class="py-0 text-center align-middle" width="60" class="text-center align-middle py-0">
                                            <a href="#" data-add title="{{ __('Add Color') }}"><i class="fa fa-plus-circle fa-2x text-muted"></i></a>
                                        </th>
                                    </tr>
                                    </thead>
                                    <tbody class="table-sm border-bottom">
                                    <tr class="new-color-row d-none">
                                        <td>
                                            <input type="text" name="embroidery_colors[0][name]" value="" class="form-control form-control-sm" required disabled />
                                        </td>
                                        <td>
                                            <input type="text" name="embroidery_colors[0][hex]" value="" class="form-control form-control-sm" maxlength="7" required disabled />
                                        </td>
                                        <td>
                                            <input type="text" name="embroidery_colors[0][order]" value="" class="form-control form-control-sm" maxlength="7" required disabled />
                                        </td>
                                        <td class="action text-center align-middle">
                                            <a href="#" data-remove title="{{ __('Remove') }}"><i class="fas fa-times fa-lg text-muted"></i></a>
                                        </td>
                                    </tr>
                                    @foreach ((!empty($product) ? $product->getEmbroideryColorPalette() : \App\Product\ColorPalette::DEFAULT_COLORS) as $color)
                                        <tr>
                                            <td>
                                                <input type="text" name="embroidery_colors[{{$loop->index}}][name]" value="{{$color['name']}}" class="form-control form-control-sm" required />
                                            </td>
                                            <td>
                                                <input type="text" name="embroidery_colors[{{$loop->index}}][hex]" value="{{$color['hex']}}" class="form-control form-control-sm" maxlength="7" required />
                                            </td>
                                            <td>
                                                <input type="number" name="embroidery_colors[{{$loop->index}}][order]" value="{{($color['order'] ?? ($loop->index + 1) * 10)}}" class="form-control form-control-sm" />
                                            </td>
                                            <td class="action text-center align-middle">
                                                <a href="#" data-remove title="{{ __('Remove') }}"><i class="fas fa-times fa-lg text-muted"></i></a>
                                            </td>
                                        </tr>
                                    @endforeach
                                    </tbody>
                                    <tfoot class="bg-light border-bottom">
                                    <tr>
                                        <th colspan="4" class="py-2 text-right">
                                            <a href="#" data-remove-all class="btn btn-secondary text-muted mr-2">
                                                <i class="fas fa-times fa-sm mr-1"></i> {{ __('Remove All') }}
                                            </a>
                                            <a href="#" data-add class="btn btn-outline-dark text-nowrap">
                                                {{ __('Add Color') }}
                                            </a>
                                        </th>
                                    </tr>
                                    </tfoot>
                                </table>
                            </div>
                        </div>
                    </fieldset>
                </div>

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
                    const toolsConfig = @json($config);
                    const previewRequest = {
                        url: '{{ route('product.previewConfig') }}',
                        headers: { 'X-CSRF-TOKEN': "{{ csrf_token() }}" }
                    };
                    new ProductConfigPage($('#product-config-form'), toolsConfig, previewRequest);
                });
            }(jQuery));
        </script>
    @endpush
@endonce
