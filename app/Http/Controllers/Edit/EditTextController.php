<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @copyright   Copyright (c) 2021 Guidance Solutions (http://www.guidance.com)
 */
namespace App\Http\Controllers\Edit;

use App\Http\Controllers\EditController;
use App\Quasi;
use App\Quasi\EditText;
use Illuminate\Http\Request;

class EditTextController extends EditController
{
    protected function getTypeCode(): string
    {
        return EditText::TYPE_CODE;
    }

    protected function updateQuasiModel(Quasi $model, Request $request)
    {
        if (!$model instanceof EditText) {
            throw new \InvalidArgumentException('Invalid model type');
        }

        $request->validate([
            'title' => 'required',
            'font_family' => 'required',
            'font_size' => 'required',
            'color' => 'required',
            'items' => 'array|min:1'
        ], [
            'title.required' => 'Title is required',
            'font_family.required' => 'Please click "Configure" button to setup tool',
            'font_size.required' => 'Please click "Configure" button to setup tool',
            'color' => 'Please click "Configure" button to setup tool',
            'items' => 'Please add at least one letter'
        ]);

        $inputs = $request->all();

        if ($inputs) {
            $model->setTitle($inputs['title'])
                ->resetConfig()
                ->setMainImageProps((int)$inputs['x'] ?? 0, (int)$inputs['y'] ?? 0,(int)$inputs['w'] ?? 0, (int)$inputs['h'] ?? 0)
                ->setFontStyle(
                    $inputs['font_family'],
                    $inputs['color'],
                    $inputs['font_size'],
                    $inputs['bold'] ?? false,
                    $inputs['italic'] ?? false,
                    $inputs['underline'] ?? false
                );

            if (isset($inputs['items']) && is_array($inputs['items'])) {
                foreach ($inputs['items'] as $text) {
                    if (isset($text['title'], $text['x'], $text['y']) && (!isset($text['is_delete']) || !$text['is_delete'])) {
                        $model->addText($text['title'], $text['x'], $text['y']);
                    }
                }
            }
            if (isset($inputs['preview_image']) && !empty($inputs['preview_image'])) {
                $package = explode(',', $inputs['preview_image'], 2);

                if (count($package) != 2) {
                    throw new \InvalidArgumentException('Unable to save preview.');
                }
                $image = base64_decode($package[1]);

                if (false === $image) {
                    throw new \InvalidArgumentException('Unable to save preview.');
                }
                $model->save();
                $model->importPreviewImage($image);
            }
        }

        $mainImage = $request->file('main_image');
        if ($mainImage) {
            $model->save();
            $model->importMainImage($mainImage);
        }
    }
}
