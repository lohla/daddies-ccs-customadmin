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
                                <option value="number"
                                        @if (old('view', $config['view'] ?? '') == 'number') selected="selected" @endif>
                                    Color by Number
                                </option>
                                <option value="area"
                                        @if (old('view', $config['view'] ?? '')) selected="selected" @endif>
                                    Color by Area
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
                                       value="{{ old('areas') }}"
                                       class="custom-file-input{{ $errors->has('areas') ? ' is-invalid' : '' }}"
                                       accept="zip,application/octet-stream,application/zip,application/x-zip,application/x-zip-compressed"
                                       {{$model->id ? '' : 'required'}} />
                                <label class="custom-file-label" for="customFile">{{ __('Choose file') }}</label>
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
                                       value="{{ old('palette') }}"
                                       class="custom-file-input{{ $errors->has('palette') ? ' is-invalid' : '' }}"
                                       accept=".csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel" />
                                <label class="custom-file-label" for="customFile">{{ __('Choose file') }}</label>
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
                                <th scope="col" width="60" class="text-center align-middle py-0">
                                    <a href="#" data-add title="{{ __('Add Row') }}"><i class="fa fa-plus-circle fa-2x text-muted"></i></a>
                                </th>
                            </tr>
                            </thead>
                            <tbody class="border-bottom">
                            @if (is_array($config['swatches']) && count($config['swatches']))
                                @foreach ($config['swatches'] as $color)
                                    @if ($color['type'] == 'pattern')
                                        @continue
                                    @endif
                                    <tr>
                                        <td class="p-1">
                                            <input type="text" name="colors[{{$loop->index}}][title]" value="{{$color['title']}}" class="form-control form-control-sm" required />
                                        </td>
                                        <td class="py-1">
                                            <input type="text" name="colors[{{$loop->index}}][code]" value="{{$color['value']}}" class="form-control form-control-sm" maxlength="7" required />
                                        </td>
                                        <td class="py-1">
                                            <input type="number" name="colors[{{$loop->index}}][sort_order]" value="{{($loop->index + 1) * 10}}" class="form-control form-control-sm" required />
                                        </td>
                                        <td class="action py-1 text-center align-middle">
                                            <a href="#" data-remove title="{{ __('Remove') }}"><i class="fas fa-times fa-lg text-muted"></i></a>
                                        </td>
                                    </tr>
                                @endforeach
                            @endif
                            </tbody>
                        </table>
                    </div>
                </fieldset>

                <fieldset class="col-12 col-lg-4 col-xl-5 pl-lg-3 pl-xl-5">
                    <div class="form-group mt-2">
                        <label class="form-control-label h6 d-block">{{ __('Preview') }}</label>

                        @if ($model->id && is_array($config['swatches']) && count($config['swatches']))
                        <div class="preview-swatches d-flex flex-wrap">
                            @foreach ($config['swatches'] as $swatch)
                                @if ($swatch['type'] == 'pattern')
                                    <img src="{{$swatch['value']}}" class="swatch-item border rounded-circle" title="{{$swatch['title']}}" />
                                @else
                                    <span style="background-color: {{$swatch['value']}}" class="swatch-item border" title="{{$swatch['title']}}"></span>
                                @endif
                            @endforeach
                        </div>
                        @endif

                        <div class="preview_image_cbn d-block border mt-2">
                            @if (!empty($config['data']) && !empty($config['data']['baseImage']))
                                <img src="{{ $config['data']['baseImage']['path'] }}" class="base_img" alt="" />
                            @else
                                <img src="data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiA/PjxzdmcgaGVpZ2h0PSIzMnB4IiB2ZXJzaW9uPSIxLjEiIHZpZXdCb3g9IjAgMCAzMiAzMiIgd2lkdGg9IjMycHgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6c2tldGNoPSJodHRwOi8vd3d3LmJvaGVtaWFuY29kaW5nLmNvbS9za2V0Y2gvbnMiIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIj48dGl0bGUvPjxkZXNjLz48ZGVmcy8+PGcgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIiBpZD0iUGFnZS0xIiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMSI+PGcgZmlsbD0iIzkyOTI5MiIgaWQ9Imljb24tMjEtZXllLWhpZGRlbiI+PHBhdGggZD0iTTguMTA4Njk4OTEsMjAuODkxMzAxMSBDNC42MTcyMDgxNiwxOC44MzAxMTQ3IDMsMTYgMywxNiBDMywxNiA3LDkgMTYsOSBDMTcuMzA0NTEwNyw5IDE4LjUwMzk3NTIsOS4xNDcwNjQ2NiAxOS42MDE0Mzg4LDkuMzk4NTYxMjIgTDE4Ljc1MTkwMTcsMTAuMjQ4MDk4MyBDMTcuODk3MTQ4NCwxMC4wOTAwNTQ2IDE2Ljk4MDA5MjksMTAgMTYsMTAgQzgsMTAgNC4xOTk5NTExNywxNiA0LjE5OTk1MTE3LDE2IEM0LjE5OTk1MTE3LDE2IDUuNzE0NzI4MDgsMTguMzkxNzIyNSA4Ljg0NDkyNzEzLDIwLjE1NTA3MjkgTDguMTA4Njk4OTEsMjAuODkxMzAxMSBMOC4xMDg2OTg5MSwyMC44OTEzMDExIEw4LjEwODY5ODkxLDIwLjg5MTMwMTEgWiBNMTIuMzk4NTYxLDIyLjYwMTQzOSBDMTMuNDk2MDI0NiwyMi44NTI5MzU2IDE0LjY5NTQ4OTIsMjMuMDAwMDAwMSAxNiwyMyBDMjUsMjIuOTk5OTk5IDI5LDE2IDI5LDE2IEMyOSwxNiAyNy4zODI3OTE4LDEzLjE2OTg4NTYgMjMuODkxMzAwOCwxMS4xMDg2OTkyIEwyMy4xNTUwNzI3LDExLjg0NDkyNzMgQzI2LjI4NTI3MTksMTMuNjA4Mjc3NiAyNy44MDAwNDg4LDE2IDI3LjgwMDA0ODgsMTYgQzI3LjgwMDA0ODgsMTYgMjQsMjEuOTk5OTk5IDE2LDIyIEMxNS4wMTk5MDcsMjIuMDAwMDAwMSAxNC4xMDI4NTE1LDIxLjkwOTk0NTUgMTMuMjQ4MDk4MSwyMS43NTE5MDE5IEwxMi4zOTg1NjEsMjIuNjAxNDM5IEwxMi4zOTg1NjEsMjIuNjAxNDM5IEwxMi4zOTg1NjEsMjIuNjAxNDM5IFogTTE5Ljg5ODY1MzEsMTUuMTAxMzQ2OSBDMTkuOTY0OTY1OCwxNS4zOTAyMTE1IDIwLDE1LjY5MTAxNDQgMjAsMTYgQzIwLDE4LjIwOTEzOTEgMTguMjA5MTM5MSwyMCAxNiwyMCBDMTUuNjkxMDE0NCwyMCAxNS4zOTAyMTE1LDE5Ljk2NDk2NTggMTUuMTAxMzQ2OSwxOS44OTg2NTMxIEwxNiwxOSBDMTYuNzY3NzY2OSwxOS4wMDAwMDAxIDE3LjUzNTUzMzksMTguNzA3MTA2OCAxOC4xMjEzMjAzLDE4LjEyMTMyMDMgQzE4LjcwNzEwNjgsMTcuNTM1NTMzOSAxOS4wMDAwMDAxLDE2Ljc2Nzc2NjkgMTksMTYgTDE5Ljg5ODY1MzEsMTUuMTAxMzQ2OSBMMTkuODk4NjUzMSwxNS4xMDEzNDY5IEwxOS44OTg2NTMxLDE1LjEwMTM0NjkgWiBNMTYuODk4NjUzMSwxMi4xMDEzNDY5IEMxNi42MDk3ODg1LDEyLjAzNTAzNDIgMTYuMzA4OTg1NiwxMiAxNiwxMiBDMTMuNzkwODYwOSwxMiAxMiwxMy43OTA4NjA5IDEyLDE2IEMxMiwxNi4zMDg5ODU2IDEyLjAzNTAzNDIsMTYuNjA5Nzg4NSAxMi4xMDEzNDY5LDE2Ljg5ODY1MzEgTDEzLDE2IEMxMi45OTk5OTk5LDE1LjIzMjIzMzEgMTMuMjkyODkzMiwxNC40NjQ0NjYxIDEzLjg3ODY3OTcsMTMuODc4Njc5NyBDMTQuNDY0NDY2MSwxMy4yOTI4OTMyIDE1LjIzMjIzMzEsMTIuOTk5OTk5OSAxNiwxMyBMMTYuODk4NjUzMSwxMi4xMDEzNDY5IEwxNi44OTg2NTMxLDEyLjEwMTM0NjkgTDE2Ljg5ODY1MzEsMTIuMTAxMzQ2OSBaIE0yNCw3IEw3LDI0IEw4LDI1IEwyNSw4IEwyNCw3IEwyNCw3IFoiIGlkPSJleWUtaGlkZGVuIi8+PC9nPjwvZz48L3N2Zz4=" width="100%" />
                            @endif
                            @if (!empty($config['data']) && !empty($config['data']['areas']))
                                @foreach ($config['data']['areas'] as $area)
                                    <img src="{{ $area['path'] }}" class="area_img" data-area="{{ $area['id'] }}" alt="" />
                                @endforeach
                            @endif
                        </div>

                        @if (!empty($config['data']) && !empty($config['data']['areas']))
                        <label class="form-control-label h6 d-block mt-2">{{ __('Areas') }}</label>
                        <table id="areas-table" class="table">
                            <thead class="thead-light">
                                <tr>
                                    <th scope="col" class="h6 py-1 align-middle">{{ __('Title') }}</th>
                                    <th scope="col" class="h6 py-1 align-middle">{{ __('Default Color') }}</th>
                                    <th scope="col" class="py-1"></th>
                                </tr>
                            </thead>
                            <tbody class="border-bottom">
                            @foreach ($config['data']['areas'] as $area)
                                <tr data-area="{{ $area['id'] }}">
                                    <td class="p-1">
                                        <input type="text" name="areas[{{ $area['id'] }}][title]" value="{{$area['title']}}" class="form-control form-control-sm" />
                                    </td>
                                    <td class="py-1">
                                        <input type="text" name="areas[{{ $area['id'] }}][default_color]" value="{{$area['defaultFill']}}" class="form-control form-control-sm" maxlength="7" />
                                    </td>
                                    <td class="action py-1 text-center text-nowrap align-middle">
                                        <a href="#" class="show-area-btn"><small>{{ __('Preview Area') }}</small></a>
                                    </td>
                                </tr>
                            @endforeach
                            </tbody>
                        </table>
                        @endif
                    </div>

                    @if (!empty($config['base']))
                        <div class="form-group mt-2">

                            <label class="form-control-label h6 d-block">{{ __('Areas') }}</label>
                        </div>
                    @endif
                </fieldset>
            </div>
        </div>
        <div class="card-footer border-0 text-center">
            <button type="submit" class="btn btn-primary">{{ __('Save') }}</button>
            @if (($model->id ?? false))
                <a href="{{ route('delete', $model->id) }}" class="btn btn-link">{{ __('Delete') }}</a>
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
