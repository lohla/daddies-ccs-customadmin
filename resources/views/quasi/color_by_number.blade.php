@extends('layouts.app')

@section('title', __($model->id ? 'Edit Color by Number' : 'Add Color by Number'))

@section('content')
<form id="color-by-number-form" method="post" action="{{ route('cbn.put') }}" autocomplete="off" enctype="multipart/form-data">
    @csrf

    @if ($model->id)
        @method('post')
        <input type="hidden" name="id" value="{{ $model->id }}">
    @else
        @method('put')
    @endif

    <div class="card shadow">
        <div class="card-header border-0 d-flex justify-content-between">
            <h4 class="mb-0">{{ __('Color by Number Tool') }}</h4>
            <a href="{{ route('quasi') }}">&laquo; Back</a>
        </div>
        <div class="card-body">
            <div class="form-row">
                <fieldset class="col-12 col-lg-8 col-xl-7">
                    <div class="row">
                        <div class="form-group col-md-6 mt-2">
                            <label class="form-control-label h6">{{ __('Title') }}<aterix class="text-danger">*</aterix></label>
                            <input type="text"
                                   name="title"
                                   id="input-title"
                                   class="form-control {{ $errors->has('title') ? ' is-invalid' : '' }}"
                                   placeholder="{{ __('Title') }}"
                                   value="{{ old('title', $model->title) }}"
                                   required
                                   autofocus />
                            <div class="invalid-feedback" role="alert">{{ $errors->first('title') }}</div>
                        </div>
                        <div class="form-group col-md-6 mt-2">
                            <label class="form-control-label h6">{{ __('View') }} <aterix class="text-danger">*</aterix></label>
                            <select name="view" class="custom-select{{ $errors->has('view') ? ' is-invalid' : '' }}" required>
                                <option value="number" @if (old('view', $config['view'] ?? '') == 'number') selected="selected" @endif>
                                    {{ __('Color by Number') }}
                                </option>
                                <option value="area" @if (old('view', $config['view'] ?? '') == 'area') selected="selected" @endif>
                                    {{ __('Color by Area') }}
                                </option>
                            </select>
                            <div class="invalid-feedback" role="alert">{{ $errors->first('view') }}</div>
                        </div>
                    </div>
                    <div class="row">
                        <div class="form-group col-md-6 mt-2">
                            <label class="form-control-label h6">{{ __('Areas') }}<aterix class="text-danger{{$model->id ? ' d-none' : ''}}">*</aterix></label>
                            <div class="custom-file">
                                <input type="file"
                                       name="areas_file"
                                       id="areas_file_inp"
                                       class="custom-file-input{{ $errors->has('areas') ? ' is-invalid' : '' }}"
                                       accept="zip,application/octet-stream,application/zip,application/x-zip,application/x-zip-compressed"
                                       {{$model->id ? '' : 'required'}} />
                                <label class="custom-file-label" for="areas_file_inp">{{ __('Choose file') }}</label>
                                <small id="passwordHelpBlock" class="form-text text-muted">
                                    {{ __('ZIP archive with PNG/SVG files that defines image and areas to color.') }}
                                    <br /><a href="{{route('cbn.example', ['type' => 'areas'])}}" target="_blank">{{ __('Example') }}</a>
                                </small>
                                <div class="invalid-feedback" role="alert">{{ $errors->first('areas') }}</div>
                            </div>
                        </div>
                        <div class="form-group col-md-6 mt-2">
                            <label class="form-control-label h6">{{ __('Palette') }}</label>
                            <div class="custom-file">
                                <input type="file"
                                       name="palette_file"
                                       id="palette_file_inp"
                                       class="custom-file-input{{ $errors->has('palette') ? ' is-invalid' : '' }}"
                                       accept=".csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel" />
                                <label class="custom-file-label" for="palette_file_inp">{{ __('Choose file') }}</label>
                                <small id="passwordHelpBlock" class="form-text text-muted">
                                    {{ __('Uploaded palette will replace colors that\'s listed below.') }}
                                    <br /><a href="{{route('cbn.example', ['type' => 'palette'])}}" target="_blank">{{ __('Example') }}</a>
                                </small>
                                <div class="invalid-feedback" role="alert">{{ $errors->first('palette') }}</div>
                            </div>
                        </div>
                    </div>
                    <div class="form-group mt-2">
                        <label class="form-control-label h6">{{ __('Colors') }}</label>
                        <table id="colors-table" class="table{{ $errors->has('items') ? ' is-invalid' : '' }}">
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
                                        <input type="text" name="colors[0][title]" value="" class="form-control form-control-sm" required disabled />
                                    </td>
                                    <td>
                                        <input type="text" name="colors[0][code]" value="" class="form-control form-control-sm" maxlength="7" required disabled />
                                    </td>
                                    <td>
                                        <input type="number" name="colors[0][sort_order]" value="" class="form-control form-control-sm" disabled />
                                    </td>
                                    <td class="action text-center align-middle">
                                        <a href="#" data-remove title="{{ __('Remove') }}"><i class="fas fa-times fa-lg text-muted"></i></a>
                                    </td>
                                </tr>
                            @if (is_array($config['swatches']) && count($config['swatches']))
                                @foreach ($config['swatches'] as $color)
                                    @if ($color['type'] == 'pattern')
                                        @continue
                                    @endif
                                    <tr>
                                        <td>
                                            <input type="text" name="colors[{{$loop->index}}][title]" value="{{$color['title']}}" class="form-control form-control-sm" required />
                                        </td>
                                        <td>
                                            <input type="text" name="colors[{{$loop->index}}][code]" value="{{$color['value']}}" class="form-control form-control-sm" maxlength="7" required />
                                        </td>
                                        <td>
                                            <input type="number" name="colors[{{$loop->index}}][sort_order]" value="{{($loop->index + 1) * 10}}" class="form-control form-control-sm" />
                                        </td>
                                        <td class="action text-center align-middle">
                                            <a href="#" data-remove title="{{ __('Remove') }}"><i class="fas fa-times fa-lg text-muted"></i></a>
                                        </td>
                                    </tr>
                                @endforeach
                            @endif
                            </tbody>
                            <tfoot class="bg-light border-bottom">
                                <tr>
                                    <th colspan="1" class="py-2"></th>
                                    <th colspan="3" class="py-2 text-right">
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
                </fieldset>

                <fieldset class="col-12 col-lg-4 col-xl-5 pl-lg-3 pl-xl-5">
                    <div class="form-group mt-2">
                        <label class="form-control-label h6 d-block">{{ __('Preview') }}</label>

                        @if ($model->id && is_array($config['swatches']) && count($config['swatches']))
                        <div class="swatches-list d-flex flex-wrap">
                            @foreach ($config['swatches'] as $swatch)
                                @if ($swatch['type'] == 'pattern')
                                    <img src="{{$swatch['value']}}" class="swatch-item border rounded-circle" alt="" title="{{$swatch['title']}}" />
                                @else
                                    <span style="background-color: {{$swatch['value']}}" class="swatch-item border" alt="" title="{{$swatch['title']}}"></span>
                                @endif
                            @endforeach
                        </div>
                        @endif

                        <div class="preview_image_container border mt-2 p-2">
                            @if (!empty($config['data']) && !empty($config['data']['baseImage']))
                                <img src="{{ $config['data']['baseImage']['path'] }}" class="base_img" alt="" />
                            @else
                                <img src="{{ asset('images/no-preview.svg') }}" width="100%" alt="" />
                            @endif
                            @if (!empty($config['data']) && !empty($config['data']['areas']))
                                @foreach ($config['data']['areas'] as $area)
                                    <div class="area_img p-2 invisible" data-area="{{ $area['id'] }}">
                                        <img src="{{ $area['path'] }}" alt="" />
                                    </div>
                                @endforeach
                            @endif
                        </div>

                        @if (!empty($config['data']) && !empty($config['data']['areas']))
                        <label class="form-control-label h6 d-block mt-2">{{ __('Areas') }}</label>
                        <table id="areas-table" class="table table-sm">
                            <thead class="thead-light">
                                <tr>
                                    <th scope="col" class="h6 align-middle">{{ __('Title') }}</th>
                                    <th scope="col" class="h6 align-middle">{{ __('Default Color') }}</th>
                                    <th scope="col"></th>
                                </tr>
                            </thead>
                            <tbody class="border-bottom">
                            @foreach ($config['data']['areas'] as $area)
                                <tr data-area="{{ $area['id'] }}">
                                    <td>
                                        <input type="text" name="areas[{{ $area['id'] }}][title]" value="{{$area['title']}}" class="form-control form-control-sm" />
                                    </td>
                                    <td>
                                        <input type="text" name="areas[{{ $area['id'] }}][default_color]" value="{{$area['defaultFill']}}" class="form-control form-control-sm" maxlength="7" />
                                    </td>
                                    <td class="action text-center text-nowrap align-middle">
                                        <a href="#" class="show-area-btn"><small>{{ __('Preview Area') }}</small></a>
                                    </td>
                                </tr>
                            @endforeach
                            </tbody>
                        </table>
                        @endif
                    </div>
                </fieldset>
            </div>
        </div>
        <div class="card-footer border-0 text-center">
            <button type="submit" class="btn btn-primary">{{ __('Save') }}</button>
            @if (($model->id ?? false))
                <a href="{{ route('delete', $model->id) }}" class="btn btn-link"
                   data-confirm
                   data-confirm-title="{{ __('Delete Color by Number?') }}"
                   data-confirm-message="{{ __('Are you sure you want to delete "' . $model->title . '"? This action cannot be undone and all data will be lost.') }}">
                    {{ __('Delete') }}
                </a>
            @endif
        </div>
    </div>
</form>
@endsection

@once
    @push('js')
        <script src="{{ mix('/js/pages/color-by-number.js') }}"></script>
    @endpush
@endonce
