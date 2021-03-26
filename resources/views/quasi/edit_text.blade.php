@extends('layouts.app')

@section('title', $model->id ? 'Add Change Text' : 'Edit Change Text')

@section('content')
<div class="row">
    <div class="col-xl-8 order-xl-1">
        <div class="card shadow">
            <div class="card-header bg-white border-0">
                <div class="row align-items-center">
                    <h3 class="col-12 mb-0">{{ __('Change Text Tool') }}</h3>
                </div>
            </div>
            <div class="card-body">
                <form method="post" action="{{ route('text.put') }}" enctype="multipart/form-data" autocomplete="off">
                    @csrf

                    @if ($model->id)
                        @method('post')
                        <input type="hidden" name="id" value="{{ $model->id }}">
                    @else
                        @method('put')
                    @endif

                    <h6 class="heading-small text-muted mb-4">
                        {{ __('Configuration') }}
                    </h6>
                    <input type="hidden" name="x" value="6">
                    <input type="hidden" name="y" value="49">
                    <input type="hidden" name="w" value="150">
                    <input type="hidden" name="h" value="150">
                    <input type="hidden" name="font_family" value="Arial Black">
                    <input type="hidden" name="color" value="#18749a">
                    <input type="hidden" name="font_size" value="40">

                    <table class="table">
                        <thead class="thead-light">
                            <tr>
                                <th scope="col">Letter</th>
                                <th scope="col">X</th>
                                <th scope="col">Y</th>
                            </tr>
                        </thead>
                        <tbody>
                        @if ($model->id && count($config['items']))
                            @foreach ($config['items'] as $item)
                                <tr>
                                    <td>
                                        <input type="text" name="items[{{$loop->index}}][title]" value="{{$item['text']}}" class="form-control form-control-sm" maxlength="1" />
                                    </td>
                                    <td>
                                        <input type="number" name="items[{{$loop->index}}][x]" value="{{$item['x']}}" class="form-control-plaintext form-control-sm" readonly required />
                                    </td>
                                    <td>
                                        <input type="number" name="items[{{$loop->index}}][y]" value="{{$item['y']}}" class="form-control-plaintext form-control-sm" readonly required />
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
                            </tr>
                        @endif
                        </tbody>
                    </table>



                    <div class="pl-lg-4">
                        <div class="form-group{{ $errors->has('title') ? ' has-danger' : '' }}">
                            <label class="form-control-label" for="input-title">{{ __('Title') }}</label>
                            <input type="text" name="title" id="input-title"
                                   class="form-control form-control-alternative{{ $errors->has('title') ? ' is-invalid' : '' }}"
                                   placeholder="Title" value="{{ old('title', $model->title) }}"
                                   required autofocus>

                            @if ($errors->has('title'))
                                <span class="invalid-feedback" role="alert">
                                    <strong>{{ $errors->first('title') }}</strong>
                                </span>
                            @endif
                        </div>
                        <div class="form-group{{ $errors->has('Image') ? ' has-danger' : '' }}">
                            <label class="form-control-label" for="input-image">{{ __('Image') }}</label>
                            <input type="file" name="main_image" id="input-main-image"
                                   class="form-control form-control-alternative{{ $errors->has('image') ? ' is-invalid' : '' }}">

                            @if (!empty($config['image']))
                                <img src="{{ $config['image']['path'] }}" alt="preview" width="30" height="30"/>
                            @endif

                            @if ($errors->has('image'))
                                <span class="invalid-feedback" role="alert">
                                    <strong>{{ $errors->first('image') }}</strong>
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
