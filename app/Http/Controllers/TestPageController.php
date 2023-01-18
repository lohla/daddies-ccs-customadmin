<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @copyright   Copyright (c) 2022 Guidance Solutions (http://www.guidance.com)
 */
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Validation\Validator;
use Illuminate\Support\Facades\Storage;
use Psr\Log\LoggerInterface;

class TestPageController extends Controller
{
    const TEMP_UPLOAD_PATH = 'tmp/test-result';

    public function view()
    {
        return view('test.page');
    }

    public function upload(Request $request, LoggerInterface $logger)
    {
        if ($request->expectsJson()) {
            try {
                if (!Storage::exists(self::TEMP_UPLOAD_PATH)) {
                    Storage::makeDirectory(self::TEMP_UPLOAD_PATH);
                }

                $image = $request->file('imagefile');
                $name = $request->has('imagename') ? $request->get('imagename') : null;
                $fileName = is_null($name) ?
                    $image->store(self::TEMP_UPLOAD_PATH) :
                    $image->storeAs(self::TEMP_UPLOAD_PATH, $name);

                return response()->json([
                    'success' => true,
                    'uploaded_filename' => Storage::url($fileName)
                ]);
            } catch (\Throwable $e) {
                $logger->error($e);

                return response()->json([
                    'success' => false,
                    'error_message' => __('Error saving file.'),
                    'uploaded_filename' => ''
                ]);
            }
        }
    }

    public function clearStorage(Request $request, LoggerInterface $logger)
    {
        try {
            if (Storage::exists(self::TEMP_UPLOAD_PATH)) {
                Storage::deleteDirectory(self::TEMP_UPLOAD_PATH);
            }

            return response()->json([
                'success' => true
            ]);
        } catch (\Throwable $e) {
            $logger->error($e);

            return response()->json([
                'success' => false,
                'error_message' => __('Clean Storage error - see logs for more details.')
            ]);
        }
    }
}
