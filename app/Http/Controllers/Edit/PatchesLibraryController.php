<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @copyright   Copyright (c) 2022 Guidance Solutions (http://www.guidance.com)
 */
namespace App\Http\Controllers\Edit;

use App\Quasi\PatchesLibrary;

class PatchesLibraryController extends ImageLibraryController
{
    protected function getTypeCode(): string
    {
        return PatchesLibrary::TYPE_CODE;
    }
}
