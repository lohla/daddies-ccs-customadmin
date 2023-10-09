<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @copyright   Copyright (c) 2023 Guidance Solutions (http://www.guidance.com)
 */
namespace App\Http\Controllers\Edit;

use App\Quasi\EmbroideriesLibrary;

class EmbroideriesLibraryController extends ImageLibraryController
{
    protected function getTypeCode(): string
    {
        return EmbroideriesLibrary::TYPE_CODE;
    }
}
