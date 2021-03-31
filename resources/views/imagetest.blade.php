@extends('layouts.app')

@section('title', 'S3 upload test')

@section('content')

    <form method="post" action="{{ route('image.upload') }}" enctype="multipart/form-data">
        @csrf
        <input type="file" name="imagefile"/>
        <button type="submit">Upload</button>
    </form>

@endsection

