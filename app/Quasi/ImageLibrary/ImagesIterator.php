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
        return $this->getInnerIterator()->key()[0] == 'G';
    }
}
