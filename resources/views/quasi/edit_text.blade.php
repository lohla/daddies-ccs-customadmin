@extends('layouts.app')

@section('title', $model->id ? 'Edit Change Text' : 'Add Change Text')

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
                               placeholder="Title"
                               value="{{ old('title', $model->title) }}"
                               required autofocus />
                        <div class="invalid-feedback" role="alert">{{ $errors->first('title') }}</div>
                    </div>

                    <div class="form-group mt-4">
                        <label class="form-control-label h6">Upload Image (optional)</label>
                        <div class="input-group">
                            <div class="input-group-prepend">
                                <span class="input-group-text py-0">
                                @if (!empty($config['image']['path']))
                                        <img src="{{ $config['image']['path'] }}" alt="preview" height="30" />
                                    @else
                                        <img src="data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiA/PjxzdmcgaGVpZ2h0PSIzMnB4IiB2ZXJzaW9uPSIxLjEiIHZpZXdCb3g9IjAgMCAzMiAzMiIgd2lkdGg9IjMycHgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6c2tldGNoPSJodHRwOi8vd3d3LmJvaGVtaWFuY29kaW5nLmNvbS9za2V0Y2gvbnMiIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIj48dGl0bGUvPjxkZXNjLz48ZGVmcy8+PGcgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIiBpZD0iUGFnZS0xIiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMSI+PGcgZmlsbD0iIzkyOTI5MiIgaWQ9Imljb24tOTQtZm9sZGVyIj48cGF0aCBkPSJNMTcsOSBMMTUsNSBMNC4wMDI3NjAxMyw1IEMyLjg5NjY2NjI1LDUgMiw1Ljg4OTY3Mzk1IDIsNi45OTExNTUgTDIsMjUuMDA4ODQ1IEMyLDI2LjEwODUyOTUgMi44OTk3MTI2OCwyNyAzLjk5MzI4NzQ0LDI3IEwyOS4wMDY3MTI2LDI3IEMzMC4xMDc1NzQ4LDI3IDMxLDI2LjEwNzM3NzIgMzEsMjUuMDA0OTEwNyBMMzEsMTAuOTk1MDg5MyBDMzEsOS44OTMyMzE5IDMwLjEwMjkzOTksOSAyOC45OTQxNDEzLDkgTDE3LDkgTDE3LDkgWiBNMTYuMzU5OTg1NCwxMCBMMTQuNDAwMDI0NCw2IEwzLjk5MTczNDgzLDYgQzMuNDQ0MDE0ODEsNiAzLDYuNDU1MzA1NTggMyw2Ljk5MTgwMzExIEwzLDI1LjAwODE5NjkgQzMsMjUuNTU1OTU0NiAzLjQ0NjEwODYyLDI2IDMuOTkyOTY1NDQsMjYgTDI5LjAwNzAzNDYsMjYgQzI5LjU1NTQzNDIsMjYgMzAsMjUuNTU1MzY5MSAzMCwyNC45OTkxMjgzIEwzMCwxMS4wMDA4NzE3IEMzMCwxMC40NDgxMDU1IDI5LjU0NjE3MjMsMTAgMjguOTk3MDE3MiwxMCBMMTYuMzU5OTg1NCwxMCBMMTYuMzU5OTg1NCwxMCBaIiBpZD0iZm9sZGVyIi8+PC9nPjwvZz48L3N2Zz4=" alt="x" height="30" />
                                    @endif
                                </span>
                            </div>
                            <div class="custom-file">
                                <input type="file" name="main_image" id="input-main-image"
                                       class="custom-file-input{{ $errors->has('image') ? ' is-invalid' : '' }}"
                                       data-path="{{$config['image']['path']}}" />
                                <label class="custom-file-label" for="input-main-image">Choose file</label>
                                <div class="invalid-feedback" role="alert">{{ $errors->first('image') }}</div>
                            </div>
                            <input type="hidden" name="x" value="{{$config['image']['x']}}" />
                            <input type="hidden" name="y" value="{{$config['image']['y']}}" />
                            <input type="hidden" name="w" value="{{$config['image']['width']}}" />
                            <input type="hidden" name="h" value="{{$config['image']['height']}}" />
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
                                    <a href="#" data-add title="{{ __('Add Row') }}"><i class="fa fa-plus-circle fa-2x text-muted"></i></a>
                                </th>
                            </tr>
                            </thead>
                            <tbody class="border-bottom">
                            @if ($model->id && count($config['items']))
                                @foreach ($config['items'] as $item)
                                    <tr>
                                        <td>
                                            <input type="text" name="items[{{$loop->index}}][title]" value="{{$item['text']}}" class="form-control form-control-sm" maxlength="1" required />
                                        </td>
                                        <td>
                                            <input type="number" name="items[{{$loop->index}}][x]" value="{{$item['x']}}" class="form-control-plaintext form-control-sm" readonly required />
                                        </td>
                                        <td>
                                            <input type="number" name="items[{{$loop->index}}][y]" value="{{$item['y']}}" class="form-control-plaintext form-control-sm" readonly required />
                                        </td>
                                        <td class="action text-center align-middle">
                                            <a href="#" data-remove title="{{ __('Remove') }}"><i class="fas fa-times fa-lg text-muted"></i></a>
                                        </td>
                                    </tr>
                                @endforeach
                            @else
                                <tr>
                                    <td>
                                        <input type="text" name="items[0][title]" value="" class="form-control form-control-sm" maxlength="1" required />
                                    </td>
                                    <td>
                                        <input type="number" name="items[0][x]" value="" class="form-control-plaintext form-control-sm" readonly required />
                                    </td>
                                    <td>
                                        <input type="number" name="items[0][y]" value="" class="form-control-plaintext form-control-sm" readonly required />
                                    </td>
                                    <td class="action text-center align-middle">
                                        <a href="#" data-remove title="{{ __('Remove') }}"><i class="fas fa-times fa-lg text-muted"></i></a>
                                    </td>
                                </tr>
                            @endif
                            </tbody>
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
                        <div class="preview_image_container d-inline-block border">
                            @if (!empty($config['preview']))
                                <img src="{{ $config['preview'] }}" alt="preview" height="250"/>
                            @else
                                <img src="data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiA/PjxzdmcgaGVpZ2h0PSIzMnB4IiB2ZXJzaW9uPSIxLjEiIHZpZXdCb3g9IjAgMCAzMiAzMiIgd2lkdGg9IjMycHgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6c2tldGNoPSJodHRwOi8vd3d3LmJvaGVtaWFuY29kaW5nLmNvbS9za2V0Y2gvbnMiIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIj48dGl0bGUvPjxkZXNjLz48ZGVmcy8+PGcgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIiBpZD0iUGFnZS0xIiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMSI+PGcgZmlsbD0iIzkyOTI5MiIgaWQ9Imljb24tMjEtZXllLWhpZGRlbiI+PHBhdGggZD0iTTguMTA4Njk4OTEsMjAuODkxMzAxMSBDNC42MTcyMDgxNiwxOC44MzAxMTQ3IDMsMTYgMywxNiBDMywxNiA3LDkgMTYsOSBDMTcuMzA0NTEwNyw5IDE4LjUwMzk3NTIsOS4xNDcwNjQ2NiAxOS42MDE0Mzg4LDkuMzk4NTYxMjIgTDE4Ljc1MTkwMTcsMTAuMjQ4MDk4MyBDMTcuODk3MTQ4NCwxMC4wOTAwNTQ2IDE2Ljk4MDA5MjksMTAgMTYsMTAgQzgsMTAgNC4xOTk5NTExNywxNiA0LjE5OTk1MTE3LDE2IEM0LjE5OTk1MTE3LDE2IDUuNzE0NzI4MDgsMTguMzkxNzIyNSA4Ljg0NDkyNzEzLDIwLjE1NTA3MjkgTDguMTA4Njk4OTEsMjAuODkxMzAxMSBMOC4xMDg2OTg5MSwyMC44OTEzMDExIEw4LjEwODY5ODkxLDIwLjg5MTMwMTEgWiBNMTIuMzk4NTYxLDIyLjYwMTQzOSBDMTMuNDk2MDI0NiwyMi44NTI5MzU2IDE0LjY5NTQ4OTIsMjMuMDAwMDAwMSAxNiwyMyBDMjUsMjIuOTk5OTk5IDI5LDE2IDI5LDE2IEMyOSwxNiAyNy4zODI3OTE4LDEzLjE2OTg4NTYgMjMuODkxMzAwOCwxMS4xMDg2OTkyIEwyMy4xNTUwNzI3LDExLjg0NDkyNzMgQzI2LjI4NTI3MTksMTMuNjA4Mjc3NiAyNy44MDAwNDg4LDE2IDI3LjgwMDA0ODgsMTYgQzI3LjgwMDA0ODgsMTYgMjQsMjEuOTk5OTk5IDE2LDIyIEMxNS4wMTk5MDcsMjIuMDAwMDAwMSAxNC4xMDI4NTE1LDIxLjkwOTk0NTUgMTMuMjQ4MDk4MSwyMS43NTE5MDE5IEwxMi4zOTg1NjEsMjIuNjAxNDM5IEwxMi4zOTg1NjEsMjIuNjAxNDM5IEwxMi4zOTg1NjEsMjIuNjAxNDM5IFogTTE5Ljg5ODY1MzEsMTUuMTAxMzQ2OSBDMTkuOTY0OTY1OCwxNS4zOTAyMTE1IDIwLDE1LjY5MTAxNDQgMjAsMTYgQzIwLDE4LjIwOTEzOTEgMTguMjA5MTM5MSwyMCAxNiwyMCBDMTUuNjkxMDE0NCwyMCAxNS4zOTAyMTE1LDE5Ljk2NDk2NTggMTUuMTAxMzQ2OSwxOS44OTg2NTMxIEwxNiwxOSBDMTYuNzY3NzY2OSwxOS4wMDAwMDAxIDE3LjUzNTUzMzksMTguNzA3MTA2OCAxOC4xMjEzMjAzLDE4LjEyMTMyMDMgQzE4LjcwNzEwNjgsMTcuNTM1NTMzOSAxOS4wMDAwMDAxLDE2Ljc2Nzc2NjkgMTksMTYgTDE5Ljg5ODY1MzEsMTUuMTAxMzQ2OSBMMTkuODk4NjUzMSwxNS4xMDEzNDY5IEwxOS44OTg2NTMxLDE1LjEwMTM0NjkgWiBNMTYuODk4NjUzMSwxMi4xMDEzNDY5IEMxNi42MDk3ODg1LDEyLjAzNTAzNDIgMTYuMzA4OTg1NiwxMiAxNiwxMiBDMTMuNzkwODYwOSwxMiAxMiwxMy43OTA4NjA5IDEyLDE2IEMxMiwxNi4zMDg5ODU2IDEyLjAzNTAzNDIsMTYuNjA5Nzg4NSAxMi4xMDEzNDY5LDE2Ljg5ODY1MzEgTDEzLDE2IEMxMi45OTk5OTk5LDE1LjIzMjIzMzEgMTMuMjkyODkzMiwxNC40NjQ0NjYxIDEzLjg3ODY3OTcsMTMuODc4Njc5NyBDMTQuNDY0NDY2MSwxMy4yOTI4OTMyIDE1LjIzMjIzMzEsMTIuOTk5OTk5OSAxNiwxMyBMMTYuODk4NjUzMSwxMi4xMDEzNDY5IEwxNi44OTg2NTMxLDEyLjEwMTM0NjkgTDE2Ljg5ODY1MzEsMTIuMTAxMzQ2OSBaIE0yNCw3IEw3LDI0IEw4LDI1IEwyNSw4IEwyNCw3IEwyNCw3IFoiIGlkPSJleWUtaGlkZGVuIi8+PC9nPjwvZz48L3N2Zz4=" height="200" />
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
                <a href="{{ route('delete', $model->id) }}" class="btn btn-link">{{ __('Delete') }}</a>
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

