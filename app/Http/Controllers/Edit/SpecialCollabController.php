<?php

/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @category    Daddies
 * @package     CustomProduct
 * @copyright   Copyright (c) 2020 Guidance Solutions (http://www.guidance.com)
 */
namespace App\Http\Controllers\Edit;

use App\Http\Controllers\EditController;
use App\Quasi;
use App\Quasi\SpecialCollab;
use Illuminate\Http\Request;

class SpecialCollabController extends EditController
{
    protected function getTypeCode(): string
    {
        return SpecialCollab::TYPE_CODE;
    }

    protected function updateQuasiModel(Quasi $model, Request $request)
    {
        if (!$model instanceof SpecialCollab) {
            throw new \InvalidArgumentException('Invalid model');
        }
        $model->setTitle($request->get('title'));
        $model->save();
        $artboardImage = $request->file('artboard');
        $skinImage = $request->file('skin');
        $mobileSkinImage = $request->file('skin_mobile');

        if ($artboardImage) {
            $model->importArtboardImage($artboardImage);
        }
        if ($skinImage) {
            $model->importSkinImage($skinImage);
        }
        if ($mobileSkinImage) {
            $model->importMobileSkinImage($mobileSkinImage);
        }
    }
}
