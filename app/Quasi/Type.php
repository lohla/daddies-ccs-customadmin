<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @category    Daddies
 * @package     CustomProduct
 * @copyright   Copyright (c) 2020 Guidance Solutions (http://www.guidance.com)
 */
class Daddies_CustomProduct_Model_Quasi_Type
{
    protected $map = [
        Daddies_CustomProduct_Model_Quasi_ChangeImage::TYPE_CODE => [
            'Change Image',                     // Name
            'customproduct/quasi_changeImage',  // Model
            'customProduct_changeImage',        // Controller
        ],
        Daddies_CustomProduct_Model_Quasi_EditText::TYPE_CODE => [
            'Change Text',
            'customproduct/quasi_editText',
            'customProduct_editText',
        ],
        Daddies_CustomProduct_Model_Quasi_ColorByNumber::TYPE_CODE => [
            'Color by Number',
            'customproduct/quasi_colorByNumber',
            'customProduct_colorByNumber',
        ],
        Daddies_CustomProduct_Model_Quasi_ImageLibrary::TYPE_CODE => [
            'Image Library',
            'customproduct/quasi_imageLibrary',
            'customProduct_imageLibrary',
        ],
        Daddies_CustomProduct_Model_Quasi_SpecialCollab::TYPE_CODE => [
            'Special Collaboration',
            'customproduct/quasi_specialCollab',
            'customProduct_specialCollab',
        ],
    ];

    public function toOptionHash()
    {
        $options = [];

        foreach ($this->map as $code => list ($label, $model)) {
            $options[$code] = Mage::helper('customproduct')->__($label);
        }

        return $options;
    }

    public function toOptionArray()
    {
        $options = [];

        foreach ($this->map as $code => list ($label, $model)) {
            $options[] = [
                'value' => $code,
                'label' => Mage::helper('customproduct')->__($label),
            ];
        }

        return $options;
    }

    /**
     * Returns type name by code
     *
     * @param string $code Code
     * @return string Model name
     * @throws InvalidArgumentException On invalid type code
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
     * @throws InvalidArgumentException On invalid type code
     */
    public function getModelNameByCode(string $code): string
    {
        return $this->mapByIndex($code, 1);
    }

    /**
     * Returns controller path by code
     *
     * @param string $code Code
     * @return string Controller path (for example adminhtml/customProduct_changeImage)
     * @throws InvalidArgumentException On invalid type code
     */
    public function getControllerPathByCode(string $code): string
    {
        return 'adminhtml/' . $this->mapByIndex($code, 2);
    }

    protected function mapByIndex(string $code, int $index)
    {

        if (!isset($this->map[$code][$index])) {
            throw new InvalidArgumentException('Invalid type code');
        }

        return $this->map[$code][$index];
    }
}
