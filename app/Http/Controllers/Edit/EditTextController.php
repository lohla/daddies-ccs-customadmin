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
        $opt = $request->get('product')['options'][1] ?? null;

        if (!isset($opt['font_family'], $opt['font_size'], $opt['color'], $opt['title'])) {
            throw new \Exception("Required field hasn't been set");
        }
        if ($opt) {
            $model->setTitle($opt['title'] ?? null)
                ->resetConfig()
                ->setMainImagePosition((int)$opt['x'] ?? 0, (int)$opt['y'] ?? 0)
                ->setMainImageSize((int)$opt['w'] ?? 0, (int)$opt['h'] ?? 0)
                ->setFontStyle(
                    $opt['font_family'],
                    $opt['color'],
                    $opt['font_size'],
                    $opt['bold'] ?? false,
                    $opt['italic'] ?? false,
                    $opt['underline'] ?? false
                );

            if (isset($opt['values']) && is_array($opt['values'])) {
                foreach ($opt['values'] as $text) {
                    if (isset($text['title'], $text['x'], $text['y']) && (!isset($text['is_delete']) || !$text['is_delete'])) {
                        $model->addText($text['title'], $text['x'], $text['y']);
                    }
                }
            }
            if (isset($opt['preview_image']) && !empty($opt['preview_image'])) {
                $package = explode(',', $opt['preview_image'], 2);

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
        $uploadedImage = $_FILES['product']['tmp_name']['options'][1]['main_image'] ?? null;

        if ($uploadedImage) {
            $model->save();
            $model->importMainImage(new \SplFileInfo($uploadedImage));
        }
    }
}
