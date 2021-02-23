<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @copyright   Copyright (c) 2021 Guidance Solutions (http://www.guidance.com)
 */
namespace App\Quasi\ImageLibrary;

class ImagesIterator extends \FilterIterator
{
    public function accept()
    {
        return is_numeric($this->getInnerIterator()->key());
    }
}
