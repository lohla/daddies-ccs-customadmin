<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @category    Daddies
 * @package     CustomProduct
 * @copyright   Copyright (c) 2020 Guidance Solutions (http://www.guidance.com)
 */
class Daddies_CustomProduct_Model_Quasi_ColorByNumber_AreaPatternConfig_Zip_ImageFilter extends FilterIterator
{
    protected $allowedExtensions = [];

    public function __construct(Iterator $iterator, array $allowedExtensions)
    {
        parent::__construct($iterator);

        $this->allowedExtensions = array_map('strtolower', $allowedExtensions);
    }

    public function accept()
    {
        $value = $this->getInnerIterator()->current();

        return $value instanceof SplFileInfo && $this->isAllowed($value);
    }

    protected function isAllowed(SplFileInfo $fileInfo)
    {
        return in_array(strtolower($fileInfo->getExtension()), $this->allowedExtensions);
    }
}
