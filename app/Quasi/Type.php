<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @category    Daddies
 * @package     CustomProduct
 * @copyright   Copyright (c) 2021 Guidance Solutions (http://www.guidance.com)
 */
namespace App\Quasi;

class Type
{
    protected $map = [
        ChangeImage::TYPE_CODE => [
            'Change Image',                     // Name
            ChangeImage::class,                 // Class
            'customProduct_changeImage',        // Controller
        ],
        EditText::TYPE_CODE => [
            'Change Text',
            EditText::class,
            'customProduct_editText',
        ],
        ColorByNumber::TYPE_CODE => [
            'Color by Number',
            ColorByNumber::class,
            'customProduct_colorByNumber',
        ],
        ImageLibrary::TYPE_CODE => [
            'Image Library',
            ImageLibrary::class,
            'customProduct_imageLibrary',
        ],
        SpecialCollab::TYPE_CODE => [
            'Special Collaboration',
            SpecialCollab::class,
            'customProduct_specialCollab',
        ],
    ];

//    public function toOptionHash()
//    {
//        $options = [];
//
//        foreach ($this->map as $code => list ($label, $model)) {
//            $options[$code] = Mage::helper('customproduct')->__($label);
//        }
//
//        return $options;
//    }

//    public function toOptionArray()
//    {
//        $options = [];
//
//        foreach ($this->map as $code => list ($label, $model)) {
//            $options[] = [
//                'value' => $code,
//                'label' => Mage::helper('customproduct')->__($label),
//            ];
//        }
//
//        return $options;
//    }

    /**
     * Returns type name by code
     *
     * @param string $code Code
     * @return string Model name
     * @throws \InvalidArgumentException On invalid type code
     */
    public function getNameByCode(string $code): string
    {
        return $this->mapByIndex($code, 0);
    }

    /**
     * Returns type model name by code
     *
     * @param string $code Code
     * @return string Model name
     * @throws \InvalidArgumentException On invalid type code
     */
    public function getClassNameByCode(string $code): string
    {
        return $this->mapByIndex($code, 1);
    }

    /**
     * Returns controller path by code
     *
     * @param string $code Code
     * @return string Controller path (for example adminhtml/customProduct_changeImage)
     * @throws \InvalidArgumentException On invalid type code
     */
    public function getControllerPathByCode(string $code): string
    {
        return 'adminhtml/' . $this->mapByIndex($code, 2);
    }

    protected function mapByIndex(string $code, int $index)
    {

        if (!isset($this->map[$code][$index])) {
            throw new \InvalidArgumentException('Invalid type code');
        }

        return $this->map[$code][$index];
    }
}
