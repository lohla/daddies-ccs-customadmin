@extends('layouts.app')

@section('title', 'Products')

@section('content')
<div class="card shadow">
    <div class="card-header border-0">
        <div class="card-actions text-left">
            <a href="{{ route('product.create') }}" class="btn btn-sm btn-secondary">Add Product</a>
        </div>
    </div>

    <div class="table-responsive">
        <table class="table align-items-center table-flush">
            <thead class="thead-light">
                <tr>
                    <th scope="col" width="50">ID</th>
                    <th scope="col">SKU</th>
                    <th scope="col">Created On</th>
                    <th scope="col">Modified On</th>
                    <th scope="col"></th>
                </tr>
            </thead>
            <tbody>
                @foreach ($products as $p)
                <tr>
                    <td>{{ $p->id }}</td>
                    <td>{{ $p->sku }}</td>
                    <td>{{ $p->created_at }}</td>
                    <td>{{ $p->updated_at }}</td>
                    <td class="text-right">
                        <div class="dropdown float-right">
                            <a class="btn btn-sm btn-icon-only border text-muted" href="#" role="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                <i class="fa fa-cog"></i>
                            </a>
                            <div class="dropdown-menu dropdown-menu-right dropdown-menu-arrow">
                                <a class="dropdown-item" target="_blank" href="{{ route('product.config', ['sku' => $p->sku, 'topGraphic' => false]) }}">{{ __('Get Custom Tool Config') }}</a>
                                <a class="dropdown-item" target="_blank" href="{{ route('product.config', ['sku' => $p->sku, 'topGraphic' => true]) }}">{{ __('Get Top Graphic Config') }}</a>
                                <a class="dropdown-item" target="_blank" href="{{ route('product.config', ['sku' => $p->sku, 'patches' => true]) }}">{{ __('Get Patches Config') }}</a>
                                <a class="dropdown-item" target="_blank" href="{{ route('product.config', ['sku' => $p->sku, 'embroidery' => true]) }}">{{ __('Get Embroidery Config') }}</a>
                            </div>
                        </div>
                        <a class="float-right pt-1 mr-3" href="{{ route('product.edit', ['id' => $p->id]) }}">{{ __('Edit') }}</a>
                    </td>
                </tr>
                @endforeach
            </tbody>
        </table>
    </div>

    <div class="card-footer py-4">
        <nav class="d-flex justify-content-end" aria-label="...">

        </nav>
    </div>
</div>
@endsection

