<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @category    Daddies
 * @package     CustomProduct
 * @copyright   Copyright (c) 2020 Guidance Solutions (http://www.guidance.com)
 */
class Daddies_CustomProduct_Model_Quasi_ImageLibrary_ImagesIterator extends FilterIterator
{
    public function accept()
    {
        return is_numeric($this->getInnerIterator()->key());
    }
}