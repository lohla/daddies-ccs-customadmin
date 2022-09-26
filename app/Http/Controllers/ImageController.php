<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @copyright   Copyright (c) 2021 Guidance Solutions (http://www.guidance.com)
 */
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Psr\Log\LoggerInterface;

class ImageController extends Controller
{
    const UPLOAD_PATH = 'custom-images';
    const UPLOAD_DISK = 's3';

    public function upload(Request $request, LoggerInterface $logger)
    {
        if ($request->expectsJson()) {
            try {
                $image = $request->file('imagefile');
                $name = $request->has('imagename') ? $request->get('imagename') : null;
                $fileName = is_null($name) ?
                    $image->store(self::UPLOAD_PATH, self::UPLOAD_DISK) :
                    $image->storeAs(self::UPLOAD_PATH, $name, self::UPLOAD_DISK);

                return response()->json([
                    'success' => true,
                    'uploaded_filename' => Storage::disk(self::UPLOAD_DISK)->url($fileName),
                ]);
            } catch (\Throwable $e) {
                $logger->error($e);

                return response()->json([
                    'success' => false,
                    'error_message' => __('Error saving file.'),
                    'uploaded_filename' => '',
                ]);
            }
        }
    }
}
