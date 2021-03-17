@include('header', ['page_name' => 'Customization Tools'])

<div class="row">
    <div class="col">
        <div class="card shadow">
            <div class="card-header border-0">
                <div class="row align-items-center">
                    <div class="col-8">
                        @if (Session::has('error'))
                            <p>{{ Session::get('error') }}</p>
                        @endif
                        @if (Session::has('success'))
                            <p>{{ Session::get('success') }}</p>
                        @endif
                    </div>
                    <div class="col-xl-8 text-left">
                        <a href="{{ route('change_image.create') }}" class="btn btn-sm btn-primary">Add Change Image</a>
                        <a href="{{ route('text.create') }}" class="btn btn-sm btn-primary">Add Change Text</a>
                        <a href="{{ route('cbn.create') }}" class="btn btn-sm btn-primary">Add Color by Number</a>
                        <a href="{{ route('imglib.create') }}" class="btn btn-sm btn-primary">Add Image Library</a>
                        <a href="{{ route('collab.create') }}" class="btn btn-sm btn-primary">Add Special Collaboration</a>
                    </div>
                </div>
            </div>

            <div class="col-12">
                                    </div>

            <div class="table-responsive">
                <table class="table align-items-center table-flush">
                    <thead class="thead-light">
                        <tr>
                            <th scope="col" width="50">ID</th>
                            <th scope="col">Title</th>
                            <th scope="col">Type</th>
                            <th scope="col">Created On</th>
                            <th scope="col">Modified On</th>
                            <th scope="col"></th>
                        </tr>
                    </thead>
                    <tbody>
                        @foreach ($quasi as $q)
                        <tr>
                            <td>{{ $q->id }}</td>
                            <td>{{ $q->title }}</td>
                            <td>{{ $q->type }}</td>
                            <td>{{ $q->created_at }}</td>
                            <td>{{ $q->updated_at }}</td>
                            <td class="text-right">
                                <div class="dropdown">
                                    <a class="btn btn-sm btn-icon-only text-light" href="#" role="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                        <i class="fas fa-ellipsis-v"></i>
                                    </a>
                                    <div class="dropdown-menu dropdown-menu-right dropdown-menu-arrow">
                                        <a class="dropdown-item" href="{{ route('edit', ['id' => $q->id]) }}">Edit</a>
                                    </div>
                                </div>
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
    </div>
</div>

@include('footer')
