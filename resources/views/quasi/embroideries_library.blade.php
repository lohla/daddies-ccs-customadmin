@extends('layouts.app')

@section('title', __($model->id ? 'Edit Embroidery Icons' : 'Add Embroidery Icons'))

@section('content')
<form id="embroideries-library-form" method="post" action="{{ route('embroiderieslib.put') }}" autocomplete="off" enctype="multipart/form-data">
    @csrf

    @if ($model->id)
        @method('post')
        <input type="hidden" name="id" value="{{ $model->id }}">
    @else
        @method('put')
    @endif

    <div class="card shadow">
        <div class="card-header border-0 d-flex justify-content-between">
            <h4 class="mb-0">{{ __('Embroidery Icons Tool') }}</h4>
            <a href="{{ route('quasi') }}">&laquo; Back</a>
        </div>
        <div class="card-body">
            <div class="form-row">
                <fieldset class="col-12 col-md-5 col-xl-4">
                    <div class="form-group">
                        <label class="form-control-label h6">{{ __('Title') }}<aterix class="text-danger">*</aterix></label>
                        <input type="text"
                               name="title"
                               value="{{ old('title', $model->title) }}"
                               class="form-control{{ $errors->has('title') ? ' is-invalid' : '' }}"
                               placeholder="{{ __('Title') }}"
                               required
                               autofocus />
                        <div class="invalid-feedback" role="alert">{{ $errors->first('title') }}</div>
                    </div>
                    <div class="form-group">
                        <label class="form-control-label h6">{{ __('Items per Row') }}<aterix class="text-danger">*</aterix></label>
                        <input type="number"
                               name="items_per_row"
                               value="{{ old('items_per_row', $config['sidebar']['columnsNum'] ?? '') }}"
                               class="form-control{{ $errors->has('items_per_row') ? ' is-invalid' : '' }}"
                               placeholder="{{ __('Number of columns in sidebar') }}"
                               required />
                        <div class="invalid-feedback" role="alert">{{ $errors->first('items_per_row') }}</div>
                    </div>
                    <div class="custom-control custom-checkbox">
                        <input type="checkbox" name="show_info" id="show-info-check" class="custom-control-input" value="1" @if (old('show_info', $config['sidebar']['showInfo'] ?? false )) checked="checked" @endif />
                        <label class="custom-control-label" for="show-info-check">{{ __('Show Image Info') }}</label>
                    </div>
                </fieldset>

                <fieldset class="col-12 col-md-7 col-xl-8 pl-md-4">
                    <div class="form-group">
                        <label class="form-control-label h6">{{ __('Items') }}</label>
                        <table id="items-table" class="table">
                            <thead class="thead-light">
                                <tr>
                                    <th scope="col" width="100">{{ __('Image') }}</th>
                                    <th scope="col">{{ __('Label') }}</th>
                                    <th scope="col">{{ __('Artist') }}</th>
                                    <th scope="col" width="100">{{ __('Sort Order') }}</th>
                                    <th scope="col" width="60" class="text-center align-middle py-0"></th>
                                </tr>
                            </thead>
                            <tbody class="table-sm">
                            @if ($config)
                                @if (is_array($config['items']) && count($config['items']))
                                    @foreach ($config['items'] as $item)
                                        <tr>
                                            <td class="align-middle">
                                                <img src="{{$item['content']}}" class="img-thumbnail w-100" alt="" />
                                                <input type="hidden" name="image[old][{{ $item['index'] }}]" value="" />
                                                <input type="hidden" name="remove[old][{{ $item['index'] }}]" class="remove-item-flag" value="" />
                                            </td>
                                            <td class="align-middle">
                                                <input type="text" name="label[old][{{ $item['index'] }}]" value="{{ $item['title'] }}" class="form-control form-control-sm" />
                                            </td>
                                            <td class="align-middle">
                                                <input type="text" name="artist[old][{{ $item['index'] }}]" value="{{ $item['description'] }}" class="form-control form-control-sm" />
                                            </td>
                                            <td class="align-middle">
                                                <input type="number" name="sort[old][{{ $item['index'] }}]" value="{{ 10 * ($loop->index + 1) }}" class="form-control form-control-sm" required />
                                            </td>
                                            <td class="action text-center align-middle">
                                                <a href="#" data-remove title="{{ __('Remove') }}"><i class="fas fa-times fa-lg text-muted"></i></a>
                                            </td>
                                        </tr>
                                    @endforeach
                                @endif
                            @endif
                            <tr class="new-item-row d-none">
                                <td class="align-middle">
                                    <img src="" class="new-item-img img-thumbnail w-100" alt="" />
                                    <input type="hidden" name="image[new][0]" class="new-item-value" value="" disabled />
                                    <input type="hidden" name="remove[new][0]" class="remove-item-flag" value="" disabled />
                                </td>
                                <td class="align-middle">
                                    <input type="text" name="label[new][0]" value="" class="form-control form-control-sm" disabled />
                                </td>
                                <td class="align-middle">
                                    <input type="text" name="artist[new][0]" value="" class="form-control form-control-sm" disabled />
                                </td>
                                <td class="align-middle">
                                    <input type="number" name="sort[new][0]" value="" class="form-control form-control-sm" disabled />
                                </td>
                                <td class="action text-center align-middle">
                                    <a href="#" data-remove title="{{ __('Remove') }}"><i class="fas fa-times fa-lg text-muted"></i></a>
                                </td>
                            </tr>
                            </tbody>
                            <tfoot class="bg-light border-bottom">
                                <tr>
                                    <th colspan="2" class="py-2"></th>
                                    <th colspan="3" class="py-2 text-right">
                                        <a href="#" class="btn btn-outline-dark text-nowrap" data-toggle="modal" data-target="#addItemsModal">{{ __('Add Icons') }}</a>
                                    </th>
                                </tr>
                            </tfoot>
                        </table>
                    </div>
                </fieldset>
            </div>
        </div>
        <div class="card-footer border-0 text-center">
            <button type="submit" class="btn btn-primary">{{ __('Save') }}</button>
            @if (($model->id ?? false))
                <a href="{{ route('delete', $model->id) }}" class="btn btn-link"
                   data-confirm
                   data-confirm-title="{{ __('Delete Embroidery Icons?') }}"
                   data-confirm-message="{{ __('Are you sure you want to delete "' . $model->title . '"? This action cannot be undone and all data will be lost.') }}">
                    {{ __('Delete') }}
                </a>
            @endif
        </div>
    </div>
</form>

<div class="modal fade" id="addItemsModal" tabindex="-1" role="dialog" aria-labelledby="addItemsModalLabel" aria-hidden="true">
    <div class="modal-dialog" role="document">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="addItemsModalLabel">{{ __('Add Icons') }}</h5>
                <button type="button" class="close" data-dismiss="modal" aria-label="{{ __('Close') }}">
                    <span aria-hidden="true">&times;</span>
                </button>
            </div>
            <div class="modal-body">
                <input type="file" id="new-items-inp" class="custom-file-input fileup-input" multiple accept="image/*" />
                <div class="fileup-dropzone mb-3">{{ __('Drop files here or click to upload.')  }}</div>

                <div class="fileup-list-wrap">
                    <table class="table table-sm">
                        <tbody id="new-items-queue" class="fileup-list"></tbody>
                    </table>
                </div>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-secondary" id="upload-items-btn">{{ __('Upload') }}</button>
            </div>
        </div>
    </div>
</div>
@endsection

@once
    @push('js')
        <script type="module" src="{{ mix('/js/pages/image-library.js') }}"></script>
        <script type="text/javascript">
            (function ($) {
                $(document).ready(function () {
                    new ImageLibraryPage($('#embroideries-library-form'), $('#addItemsModal'), {
                        url: '{{ route('embroiderieslib.upload') }}',
                        headers: { 'X-CSRF-TOKEN': "{{ csrf_token() }}" }
                    });
                });
            }(jQuery));
        </script>
    @endpush
@endonce
