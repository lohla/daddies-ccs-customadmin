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
    public function upload(Request $request, LoggerInterface $logger)
    {
        if ($request->expectsJson()) {
            try {
                $fileName = $request->file('imagefile')->storePublicly('custom-images', 's3');

                return response()->json([
                    'success' => true,
                    'uploaded_filename' => Storage::disk('s3')->url($fileName),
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
