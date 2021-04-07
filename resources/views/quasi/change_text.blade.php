@extends('layouts.app')

@section('title', __($model->id ? 'Edit Change Text' : 'Add Change Text'))

@section('content')
<form id="change-text-form" method="post" action="{{ route('text.put') }}" enctype="multipart/form-data" autocomplete="off">
    @csrf

    @if ($model->id)
        @method('post')
        <input type="hidden" name="id" value="{{ $model->id }}">
    @else
        @method('put')
    @endif

    <div class="card shadow">
        <div class="card-header border-0 d-flex justify-content-between">
            <h4 class="mb-0">{{ __('Change Text Tool') }}</h4>
            <a href="{{ route('quasi') }}">&laquo; Back</a>
        </div>
        <div class="card-body">
            <div class="form-row">
                <fieldset class="col-12 col-md-7">
                    <div class="form-group mt-2">
                        <label class="form-control-label h6">{{ __('Enter Title') }}<aterix class="text-danger">*</aterix></label>
                        <input type="text" name="title"
                               class="form-control {{ $errors->has('title') ? ' is-invalid' : '' }}"
                               placeholder="{{ __('Title') }}"
                               value="{{ old('title', $model->title) }}"
                               required autofocus />
                        <div class="invalid-feedback" role="alert">{{ $errors->first('title') }}</div>
                    </div>

                    <div class="form-group mt-4">
                        <label class="form-control-label h6">{{ __('Upload Image (optional)') }}</label>
                        <div class="input-group">
                            <div class="input-group-prepend">
                                <span class="input-group-text py-0">
                                @if (!empty($config['image']['path'] ?? false))
                                        <img id="main_image_preview" src="{{ $config['image']['path'] }}" alt="" height="30" />
                                    @else
                                        <img id="main_image_preview" src="data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiA/PjxzdmcgaGVpZ2h0PSIzMnB4IiB2ZXJzaW9uPSIxLjEiIHZpZXdCb3g9IjAgMCAzMiAzMiIgd2lkdGg9IjMycHgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6c2tldGNoPSJodHRwOi8vd3d3LmJvaGVtaWFuY29kaW5nLmNvbS9za2V0Y2gvbnMiIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIj48dGl0bGUvPjxkZXNjLz48ZGVmcy8+PGcgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIiBpZD0iUGFnZS0xIiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMSI+PGcgZmlsbD0iIzkyOTI5MiIgaWQ9Imljb24tOTQtZm9sZGVyIj48cGF0aCBkPSJNMTcsOSBMMTUsNSBMNC4wMDI3NjAxMyw1IEMyLjg5NjY2NjI1LDUgMiw1Ljg4OTY3Mzk1IDIsNi45OTExNTUgTDIsMjUuMDA4ODQ1IEMyLDI2LjEwODUyOTUgMi44OTk3MTI2OCwyNyAzLjk5MzI4NzQ0LDI3IEwyOS4wMDY3MTI2LDI3IEMzMC4xMDc1NzQ4LDI3IDMxLDI2LjEwNzM3NzIgMzEsMjUuMDA0OTEwNyBMMzEsMTAuOTk1MDg5MyBDMzEsOS44OTMyMzE5IDMwLjEwMjkzOTksOSAyOC45OTQxNDEzLDkgTDE3LDkgTDE3LDkgWiBNMTYuMzU5OTg1NCwxMCBMMTQuNDAwMDI0NCw2IEwzLjk5MTczNDgzLDYgQzMuNDQ0MDE0ODEsNiAzLDYuNDU1MzA1NTggMyw2Ljk5MTgwMzExIEwzLDI1LjAwODE5NjkgQzMsMjUuNTU1OTU0NiAzLjQ0NjEwODYyLDI2IDMuOTkyOTY1NDQsMjYgTDI5LjAwNzAzNDYsMjYgQzI5LjU1NTQzNDIsMjYgMzAsMjUuNTU1MzY5MSAzMCwyNC45OTkxMjgzIEwzMCwxMS4wMDA4NzE3IEMzMCwxMC40NDgxMDU1IDI5LjU0NjE3MjMsMTAgMjguOTk3MDE3MiwxMCBMMTYuMzU5OTg1NCwxMCBMMTYuMzU5OTg1NCwxMCBaIiBpZD0iZm9sZGVyIi8+PC9nPjwvZz48L3N2Zz4=" alt="x" height="30" />
                                    @endif
                                </span>
                            </div>
                            <div class="custom-file">
                                <input type="file" name="main_image" id="input-main-image" accept="image/*"
                                       class="custom-file-input{{ $errors->has('image') ? ' is-invalid' : '' }}"
                                       data-preview-elem="#main_image_preview"
                                       data-path="{{$config['image']['path'] ?? ''}}" />
                                <label class="custom-file-label" for="input-main-image">{{ __('Choose file') }}</label>
                                <div class="invalid-feedback" role="alert">{{ $errors->first('image') }}</div>
                            </div>
                            <input type="hidden" name="w" value="{{$config['image']['size']['width'] ?? ''}}" />
                            <input type="hidden" name="h" value="{{$config['image']['size']['height'] ?? ''}}" />
                            <input type="hidden" name="x" value="{{$config['image']['position']['x'] ?? ''}}" />
                            <input type="hidden" name="y" value="{{$config['image']['position']['y'] ?? ''}}" />
                        </div>
                    </div>

                    <div class="form-group mt-4">
                        <label class="form-control-label h6">{{ __('Add Letters') }}<aterix class="text-danger">*</aterix></label>

                        <table id="letters-table" class="table{{ $errors->has('items') ? ' is-invalid' : '' }}">
                            <thead class="thead-light">
                                <tr>
                                    <th scope="col">{{ __('Letter') }}</th>
                                    <th scope="col">{{ __('X') }}</th>
                                    <th scope="col">{{ __('Y') }}</th>
                                    <th scope="col" class="text-center align-middle py-0">
                                        <a href="#" data-add title="{{ __('Add Letter') }}"><i class="fa fa-plus-circle fa-2x text-muted"></i></a>
                                    </th>
                                </tr>
                            </thead>
                            <tbody class="border-bottom">
                            @if ($model->id && count($config['items']))
                                @foreach ($config['items'] as $item)
                                    <tr>
                                        <td>
                                            <input type="text" name="items[{{$loop->index}}][title]" value="{{ old("items.$loop->index.title", $item['text']) }}" class="form-control form-control-sm" maxlength="1" required />
                                        </td>
                                        <td>
                                            <input type="number" name="items[{{$loop->index}}][x]" value="{{ old("items.$loop->index.x", $item['x']) }}" class="form-control-plaintext form-control-sm" tabindex="-1" readonly required />
                                        </td>
                                        <td>
                                            <input type="number" name="items[{{$loop->index}}][y]" value="{{ old("items.$loop->index.y", $item['y']) }}" class="form-control-plaintext form-control-sm" tabindex="-1" readonly required />
                                        </td>
                                        <td class="action text-center align-middle">
                                            <a href="#" data-remove title="{{ __('Remove') }}"><i class="fas fa-times fa-lg text-muted"></i></a>
                                        </td>
                                    </tr>
                                @endforeach
                            @else
                                <tr>
                                    <td>
                                        <input type="text" name="items[0][title]" value="{{ old('items.0.title') }}" class="form-control form-control-sm" maxlength="1" required />
                                    </td>
                                    <td>
                                        <input type="number" name="items[0][x]" value="{{ old('items.0.x') }}" class="form-control-plaintext form-control-sm" readonly required />
                                    </td>
                                    <td>
                                        <input type="number" name="items[0][y]" value="{{ old('items.0.y') }}" class="form-control-plaintext form-control-sm" readonly required />
                                    </td>
                                    <td class="action text-center align-middle">
                                        <a href="#" data-remove title="{{ __('Remove') }}"><i class="fas fa-times fa-lg text-muted"></i></a>
                                    </td>
                                </tr>
                            @endif
                            </tbody>
                            <tfoot class="bg-light border-bottom">
                                <tr>
                                    <th colspan="2" class="py-2"></th>
                                    <th colspan="2" class="py-2 text-right">
                                        <a href="#" data-add class="btn btn-outline-dark text-nowrap">{{ __('Add Letter') }}</a>
                                    </th>
                                </tr>
                            </tfoot>
                        </table>
                        <div class="invalid-feedback" role="alert">{{ $errors->first('items') }}</div>

                        <div class="text-center mt-2">
                            <a href="#" class="configure-btn btn btn-secondary">Configure</a>
                        </div>

                        <input type="hidden" name="font_family" value="{{$config['style']['fontFamily']}}" required class="{{ $errors->has('font_family') ? ' is-invalid' : '' }}" />
                        <input type="hidden" name="font_size" value="{{$config['style']['fontSize']}}" required class="{{ $errors->has('font_size') ? ' is-invalid' : '' }}" />
                        <input type="hidden" name="color" value="{{$config['style']['color']}}" required class="{{ $errors->has('color') ? ' is-invalid' : '' }}" />
                        <input type="hidden" name="bold" value="{{$config['style']['bold']}}" />
                        <input type="hidden" name="italic" value="{{$config['style']['italic']}}" />
                        <input type="hidden" name="underline" value="{{$config['style']['underline']}}" />
                        <div class="invalid-feedback text-center" role="alert">
                            {{ $errors->first('font_family') ?? $errors->first('font_size') ?? $errors->first('color') }}
                        </div>
                    </div>
                </fieldset>

                <fieldset class="col-12 col-md-5 px-4 text-center">
                    <div class="form-group mt-2">
                        <label class="form-control-label h6 d-block">{{ __('Preview') }}</label>
                        <div class="preview_image_container border mt-2">
                            @if (!empty($config['params']['preview'] ?? false))
                                <img src="{{ $config['params']['preview'] }}" alt="" />
                            @else
                                <img src="{{ asset('images/no-preview.svg') }}" alt="" />
                            @endif
                        </div>
                        <input type="hidden" name="preview_image" value="" />
                    </div>
                </fieldset>
            </div>
        </div>
        <div class="card-footer border-0 text-center">
            <button type="submit" class="btn btn-primary">{{ __('Save') }}</button>
            @if (($model->id ?? false))
                <a href="{{ route('delete', $model->id) }}" class="btn btn-link"
                   data-confirm
                   data-confirm-title="{{ __('Delete Change Text?') }}"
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
        <script src="{{ asset('/js/customization_tool/bundle.js') }}"></script>
        <script src="{{ mix('/js/pages/change-text.js') }}"></script>
    @endpush
@endonce

