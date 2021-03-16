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
                                <label class="form-control-label" for="input-sku">{{ __('SKU') }}</label>
                                <input type="text" name="sku" id="input-sku"
                                       class="form-control form-control-alternative{{ $errors->has('sku') ? ' is-invalid' : '' }}"
                                       value="{{ old('sku', $product->sku ?? '') }}"
                                       placeholder="SKU"
                                       required autofocus>

                                @if ($errors->has('sku'))
                                    <span class="invalid-feedback" role="alert">
                                        <strong>{{ $errors->first('sku') }}</strong>
                                    </span>
                                @endif
                            </div>
                            <div class="form-group{{ $errors->has('canvas_type') ? ' has-danger' : '' }}">
                                <label class="form-control-label" for="input-canvas_type">{{ __('Canvas Type') }}</label>
                                <select name="canvas_type" id="input-canvas_type"
                                        class="form-control form-control-alternative{{ $errors->has('canvas_type') ? ' is-invalid' : '' }}">
                                    @foreach(\App\Product\CanvasType::getAllOptions() as $value => $label)
                                        <option value="{{ $value }}" @if ($value == ($product->canvas_type ?? '')) selected @endif>
                                            {{ $label }}
                                        </option>
                                    @endforeach
                                </select>
                                @if ($errors->has('canvas_type'))
                                    <span class="invalid-feedback" role="alert">
                                        <strong>{{ $errors->first('canvas_type') }}</strong>
                                    </span>
                                @endif
                            </div>
                            <div class="form-group{{ $errors->has('init_direct') ? ' has-danger' : '' }}">
                                <label class="form-control-label" for="input-canvas_type">{{ __('Initial Direction') }}</label>
                                <select name="init_direct" id="input-init_direct"
                                        class="form-control form-control-alternative{{ $errors->has('init_direct') ? ' is-invalid' : '' }}">
                                    @foreach(\App\Product\Direction::getAllOptions() as $value => $label)
                                        <option value="{{ $value }}" @if ($value == ($product->init_direct ?? '')) selected @endif>
                                            {{ $label }}
                                        </option>
                                    @endforeach
                                </select>
                                @if ($errors->has('init_direct'))
                                    <span class="invalid-feedback" role="alert">
                                        <strong>{{ $errors->first('init_direct') }}</strong>
                                    </span>
                                @endif
                            </div>
                            <div class="form-group{{ $errors->has('init_back_color') ? ' has-danger' : '' }}">
                                <label class="form-control-label" for="input-init_back_color">{{ __('Initial Background Color') }}</label>
                                <input type="text" name="init_back_color" id="input-init_back_color"
                                       class="form-control form-control-alternative{{ $errors->has('init_back_color') ? ' is-invalid' : '' }}"
                                       value="{{ old('title', $product->init_back_color ?? '') }}"
                                       placeholder="#ABC123"
                                       autofocus>

                                @if ($errors->has('init_back_color'))
                                    <span class="invalid-feedback" role="alert">
                                        <strong>{{ $errors->first('init_back_color') }}</strong>
                                    </span>
                                @endif
                            </div>
                            <div class="form-group{{ $errors->has('show_layers_list') ? ' has-danger' : '' }}">
                                <label class="form-control-label" for="input-canvas_type">{{ __('Show Layers List') }}</label>
                                <select name="show_layers_list" id="input-show_layers_list"
                                        class="form-control form-control-alternative{{ $errors->has('show_layers_list') ? ' is-invalid' : '' }}">
                                        <option value="1" @if ($product->show_layers_list ?? false) selected @endif>
                                            {{ __('Yes') }}
                                        </option>
                                        <option value="0" @if (!($product->show_layers_list ?? false)) selected @endif>
                                            {{ __('No') }}
                                        </option>
                                </select>
                                @if ($errors->has('show_layers_list'))
                                    <span class="invalid-feedback" role="alert">
                                        <strong>{{ $errors->first('show_layers_list') }}</strong>
                                    </span>
                                @endif
                            </div>
                            <div class="form-group{{ $errors->has('enable_background') ? ' has-danger' : '' }}">
                                <label class="form-control-label" for="input-canvas_type">{{ __('Enable Background Tool') }}</label>
                                <select name="enable_background" id="input-enable_background"
                                        class="form-control form-control-alternative{{ $errors->has('enable_background') ? ' is-invalid' : '' }}">
                                    <option value="1" @if ($product->enable_background ?? false) selected @endif>
                                        {{ __('Yes') }}
                                    </option>
                                    <option value="0" @if (!($product->enable_background ?? false)) selected @endif>
                                        {{ __('No') }}
                                    </option>
                                </select>
                                @if ($errors->has('enable_background'))
                                    <span class="invalid-feedback" role="alert">
                                        <strong>{{ $errors->first('enable_background') }}</strong>
                                    </span>
                                @endif
                            </div>
                            <div class="form-group{{ $errors->has('enable_add_image') ? ' has-danger' : '' }}">
                                <label class="form-control-label" for="input-canvas_type">{{ __('Enable Background Tool') }}</label>
                                <select name="enable_add_image" id="input-enable_add_image"
                                        class="form-control form-control-alternative{{ $errors->has('enable_add_image') ? ' is-invalid' : '' }}">
                                    <option value="1" @if ($product->enable_add_image ?? false) selected @endif>
                                        {{ __('Yes') }}
                                    </option>
                                    <option value="0" @if (!($product->enable_add_image ?? false)) selected @endif>
                                        {{ __('No') }}
                                    </option>
                                </select>
                                @if ($errors->has('enable_add_image'))
                                    <span class="invalid-feedback" role="alert">
                                        <strong>{{ $errors->first('enable_add_image') }}</strong>
                                    </span>
                                @endif
                            </div>
                            <div class="form-group{{ $errors->has('enable_add_text') ? ' has-danger' : '' }}">
                                <label class="form-control-label" for="input-canvas_type">{{ __('Enable Add Text Tool') }}</label>
                                <select name="enable_add_text" id="input-enable_add_text"
                                        class="form-control form-control-alternative{{ $errors->has('enable_add_text') ? ' is-invalid' : '' }}">
                                    <option value="1" @if ($product->enable_add_text ?? false) selected @endif>
                                        {{ __('Yes') }}
                                    </option>
                                    <option value="0" @if (!($product->enable_add_text ?? false)) selected @endif>
                                        {{ __('No') }}
                                    </option>
                                </select>
                                @if ($errors->has('enable_add_text'))
                                    <span class="invalid-feedback" role="alert">
                                        <strong>{{ $errors->first('enable_add_text') }}</strong>
                                    </span>
                                @endif
                            </div>
                            <div class="form-group{{ $errors->has('color_by_number') ? ' has-danger' : '' }}">
                                <label class="form-control-label" for="input-color_by_number">{{ __('Color by Number Tool') }}</label>
                                <select name="color_by_number" id="input-color_by_number"
                                        class="form-control form-control-alternative{{ $errors->has('color_by_number') ? ' is-invalid' : '' }}">
                                    <option value="" @if (!($product->color_by_number ?? '')) selected @endif></option>
                                    @foreach(\App\Quasi::where('type', \App\Quasi\ColorByNumber::TYPE_CODE)->orderBy('title')->get() as $q)
                                        <option value="{{ $q->id }}" @if ($q->id == ($product->color_by_number ?? '')) selected @endif>
                                            {{ $q->title }}
                                        </option>
                                    @endforeach
                                </select>
                                @if ($errors->has('color_by_number'))
                                    <span class="invalid-feedback" role="alert">
                                        <strong>{{ $errors->first('color_by_number') }}</strong>
                                    </span>
                                @endif
                            </div>
                            <div class="form-group{{ $errors->has('image_library') ? ' has-danger' : '' }}">
                                <label class="form-control-label" for="input-image_library">{{ __('Image Library Tool') }}</label>
                                <select name="image_library" id="input-image_library"
                                        class="form-control form-control-alternative{{ $errors->has('image_library') ? ' is-invalid' : '' }}">
                                    <option value="" @if (!($product->image_library ?? '')) selected @endif></option>
                                    @foreach(\App\Quasi::where('type', \App\Quasi\ImageLibrary::TYPE_CODE)->orderBy('title')->get() as $q)
                                        <option value="{{ $q->id }}" @if ($q->id == ($product->image_library ?? '')) selected @endif>
                                            {{ $q->title }}
                                        </option>
                                    @endforeach
                                </select>
                                @if ($errors->has('image_library'))
                                    <span class="invalid-feedback" role="alert">
                                        <strong>{{ $errors->first('image_library') }}</strong>
                                    </span>
                                @endif
                            </div>
                            <div class="form-group{{ $errors->has('special_collab') ? ' has-danger' : '' }}">
                                <label class="form-control-label" for="input-special_collab">{{ __('Special Collaboration Tool') }}</label>
                                <select name="special_collab" id="input-special_collab"
                                        class="form-control form-control-alternative{{ $errors->has('special_collab') ? ' is-invalid' : '' }}">
                                    <option value="" @if (!($product->special_collab ?? '')) selected @endif></option>
                                    @foreach(\App\Quasi::where('type', \App\Quasi\SpecialCollab::TYPE_CODE)->orderBy('title')->get() as $q)
                                        <option value="{{ $q->id }}" @if ($q->id == ($product->special_collab ?? '')) selected @endif>
                                            {{ $q->title }}
                                        </option>
                                    @endforeach
                                </select>
                                @if ($errors->has('special_collab'))
                                    <span class="invalid-feedback" role="alert">
                                        <strong>{{ $errors->first('special_collab') }}</strong>
                                    </span>
                                @endif
                            </div>
                            <div class="form-group{{ $errors->has('change_image') ? ' has-danger' : '' }}">
                                <label class="form-control-label" for="input-change_image">{{ __('Change Image Tool') }}</label>
                                <select name="change_image" id="input-change_image"
                                        class="form-control form-control-alternative{{ $errors->has('change_image') ? ' is-invalid' : '' }}">
                                    <option value="" @if (!($product->change_image ?? '')) selected @endif></option>
                                    @foreach(\App\Quasi::where('type', \App\Quasi\ChangeImage::TYPE_CODE)->orderBy('title')->get() as $q)
                                        <option value="{{ $q->id }}" @if ($q->id == ($product->change_image ?? '')) selected @endif>
                                            {{ $q->title }}
                                        </option>
                                    @endforeach
                                </select>
                                @if ($errors->has('change_image'))
                                    <span class="invalid-feedback" role="alert">
                                        <strong>{{ $errors->first('change_image') }}</strong>
                                    </span>
                                @endif
                            </div>
                            <div class="form-group{{ $errors->has('edit_text') ? ' has-danger' : '' }}">
                                <label class="form-control-label" for="input-edit_text">{{ __('Change Text Tool') }}</label>
                                <select name="edit_text" id="input-edit_text"
                                        class="form-control form-control-alternative{{ $errors->has('edit_text') ? ' is-invalid' : '' }}">
                                    <option value="" @if (!($product->edit_text ?? '')) selected @endif></option>
                                    @foreach(\App\Quasi::where('type', \App\Quasi\EditText::TYPE_CODE)->orderBy('title')->get() as $q)
                                        <option value="{{ $q->id }}" @if ($q->id == ($product->edit_text ?? '')) selected @endif>
                                            {{ $q->title }}
                                        </option>
                                    @endforeach
                                </select>
                                @if ($errors->has('edit_text'))
                                    <span class="invalid-feedback" role="alert">
                                        <strong>{{ $errors->first('edit_text') }}</strong>
                                    </span>
                                @endif
                            </div>
                            <div class="form-group{{ $errors->has('custom_top') ? ' has-danger' : '' }}">
                                <label class="form-control-label" for="input-custom_top">{{ __('Custom Top Graphics Image Library') }}</label>
                                <select name="custom_top" id="input-custom_top"
                                        class="form-control form-control-alternative{{ $errors->has('custom_top') ? ' is-invalid' : '' }}">
                                    <option value="" @if (!($product->custom_top ?? '')) selected @endif></option>
                                    @foreach(\App\Quasi::where('type', \App\Quasi\ImageLibrary::TYPE_CODE)->orderBy('title')->get() as $q)
                                        <option value="{{ $q->id }}" @if ($q->id == ($product->custom_top ?? '')) selected @endif>
                                            {{ $q->title }}
                                        </option>
                                    @endforeach
                                </select>
                                @if ($errors->has('custom_top'))
                                    <span class="invalid-feedback" role="alert">
                                        <strong>{{ $errors->first('custom_top') }}</strong>
                                    </span>
                                @endif
                            </div>
                            <div class="form-group{{ $errors->has('custom_top_enabled') ? ' has-danger' : '' }}">
                                <label class="form-control-label" for="input-canvas_type">{{ __('Enable Custom Top Graphic') }}</label>
                                <select name="custom_top_enabled" id="input-custom_top_enabled"
                                        class="form-control form-control-alternative{{ $errors->has('custom_top_enabled') ? ' is-invalid' : '' }}">
                                    <option value="1" @if ($product->custom_top_enabled ?? false) selected @endif>
                                        {{ __('Yes') }}
                                    </option>
                                    <option value="0" @if (!($product->custom_top_enabled ?? false)) selected @endif>
                                        {{ __('No') }}
                                    </option>
                                </select>
                                @if ($errors->has('custom_top_enabled'))
                                    <span class="invalid-feedback" role="alert">
                                        <strong>{{ $errors->first('custom_top_enabled') }}</strong>
                                    </span>
                                @endif
                            </div>
                            <div class="form-group{{ $errors->has('custom_add_image') ? ' has-danger' : '' }}">
                                <label class="form-control-label" for="input-canvas_type">{{ __('Enable Add Image for Custom Top') }}</label>
                                <select name="custom_add_image" id="input-custom_add_image"
                                        class="form-control form-control-alternative{{ $errors->has('custom_add_image') ? ' is-invalid' : '' }}">
                                    <option value="1" @if ($product->custom_add_image ?? false) selected @endif>
                                        {{ __('Yes') }}
                                    </option>
                                    <option value="0" @if (!($product->custom_add_image ?? false)) selected @endif>
                                        {{ __('No') }}
                                    </option>
                                </select>
                                @if ($errors->has('custom_add_image'))
                                    <span class="invalid-feedback" role="alert">
                                        <strong>{{ $errors->first('custom_add_image') }}</strong>
                                    </span>
                                @endif
                            </div>
                            <div class="form-group{{ $errors->has('custom_add_text') ? ' has-danger' : '' }}">
                                <label class="form-control-label" for="input-canvas_type">{{ __('Enable Add Text for Custom Top') }}</label>
                                <select name="custom_add_text" id="input-custom_add_text"
                                        class="form-control form-control-alternative{{ $errors->has('custom_add_text') ? ' is-invalid' : '' }}">
                                    <option value="1" @if ($product->custom_add_text ?? false) selected @endif>
                                        {{ __('Yes') }}
                                    </option>
                                    <option value="0" @if (!($product->custom_add_text ?? false)) selected @endif>
                                        {{ __('No') }}
                                    </option>
                                </select>
                                @if ($errors->has('custom_add_text'))
                                    <span class="invalid-feedback" role="alert">
                                        <strong>{{ $errors->first('custom_add_text') }}</strong>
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
