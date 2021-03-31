<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @copyright   Copyright (c) 2021 Guidance Solutions (http://www.guidance.com)
 */
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Psr\Log\LoggerInterface;

class ImageController extends Controller
{
    public function upload(Request $request, LoggerInterface $logger)
    {
//        if ($request->expectsJson()) {
            try {
                return response()->json([
                    'success' => true,
                    'uploaded_filename' => $request->file('imagefile')->store('custom-images', 's3')

                ]);
            } catch (\Throwable $e) {
                $logger->error($e);

                return response()->json([
                    'success' => false,
                    'error_message' => __('Error saving file.'),
                    'uploaded_filename' => '',
                ]);
            }
//        }
    }

    public function form()
    {
        return view('imagetest');
    }
}
