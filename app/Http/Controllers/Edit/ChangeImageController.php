<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @copyright   Copyright (c) 2021 Guidance Solutions (http://www.guidance.com)
 */
namespace App\Http\Controllers\Edit;

use App\Http\Controllers\EditController;
use App\Quasi;

class ChangeImageController extends EditController
{
    protected function getTypeCode(): string
    {
        return Quasi\ChangeImage::TYPE_CODE;
    }

    protected function updateQuasiModel(Quasi $model, \Illuminate\Http\Request $request)
    {
        if (!$model instanceof Quasi\ChangeImage) {
            throw new \InvalidArgumentException('Invalid model');
        }
        $model->setTitle($request->get('title'));
        $model->save();
        $mainImage = $request->file('main');
        $frameImage = $request->file('frame');

        if ($mainImage) {
            $model->importMainImage($mainImage);
        }
        if ($frameImage) {
            $model->importFrameImage($frameImage);
        }
    }
}
