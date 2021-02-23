<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @copyright   Copyright (c) 2021 Guidance Solutions (http://www.guidance.com)
 */
namespace App\Quasi\ColorByNumber\AreaPatternConfig\Zip;

class ImageFilter extends \FilterIterator
{
    protected $allowedExtensions = [];

    public function __construct(\Iterator $iterator, array $allowedExtensions)
    {
        parent::__construct($iterator);

        $this->allowedExtensions = array_map('strtolower', $allowedExtensions);
    }

    public function accept()
    {
        $value = $this->getInnerIterator()->current();

        return $value instanceof \SplFileInfo && $this->isAllowed($value);
    }

    protected function isAllowed(\SplFileInfo $fileInfo)
    {
        return in_array(strtolower($fileInfo->getExtension()), $this->allowedExtensions);
    }
}
