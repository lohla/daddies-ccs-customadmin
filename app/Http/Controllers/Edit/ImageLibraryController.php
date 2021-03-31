<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @copyright   Copyright (c) 2020 Guidance Solutions (http://www.guidance.com)
 */
namespace App\Http\Controllers\Edit;

use App\Http\Controllers\EditController;
use App\Quasi;
use App\Quasi\ImageLibrary;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ImageLibraryController extends EditController
{
    const TEMP_UPLOAD_PATH = 'tmp/customproduct';

    protected function getTypeCode(): string
    {
        return ImageLibrary::TYPE_CODE;
    }

    protected function updateQuasiModel(Quasi $model, Request $request)
    {
        if (!$model instanceof ImageLibrary) {
            throw new \InvalidArgumentException('Invalid model');
        }

        $request->validate([
            'title' => 'required',
            'items_per_row' => 'required'
        ], [
            'title.required' => 'Title is required',
            'items_per_row.required' => 'Items per Row is required'
        ]);

        $model->setTitle($request->get('title'))
            ->setItemsPerRow($request->get('items_per_row'))
            ->setShouldShowInfo($request->get('show_info', false))
            ->save();

        if (isset($request->get('image')['old']) && is_array($request->get('image')['old'])) {
            foreach ($request->get('image')['old'] as $index => $fileName) {
                if (isset($request->get('remove')['old'][$index])) {
                    $model->removeImage($index);
                } else {
                    $model->updateImage(
                        $index,
                        $request->get('label')['old'][$index] ?? null,
                        $request->get('sort')['old'][$index] ?? null,
                        $request->get('artist')['old'][$index] ?? null
                    );
                }
            }
        }
        if (isset($request->get('image')['new']) && is_array($request->get('image')['new'])) {
            foreach ($request->get('image')['new'] as $index => $fileName) {
                $mediaPath = Storage::get(self::TEMP_UPLOAD_PATH . '/' . $fileName);

                if (!isset($request->get('remove')['new'][$index])) {
                    $model->importImage(
                        $request->get('label')['new'][$index] ?? '',
                        new \SplFileInfo($mediaPath),
                        (int)$request->get('sort')['new'][$index] ?? 0,
                        (int)$request->get('artist')['new'][$index] ?? 0
                    );
                }
                unlink($mediaPath);
            }
        }
    }

    public function upload(Request $request)
    {
        $result = [];

        try {
            $result['file'] = $request->file('file')->store(self::TEMP_UPLOAD_PATH);
            $result['url'] = asset($result['file']);
        } catch (\Exception $e) {
            $result = ['error' => $e->getMessage(), 'errorcode' => $e->getCode()];
        }

        return response()->json($result);
    }
}
