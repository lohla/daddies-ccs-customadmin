<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @category    Daddies
 * @package     CustomProduct
 * @copyright   Copyright (c) 2021 Guidance Solutions (http://www.guidance.com)
 */
class Daddies_CustomProduct_Model_Quasi_Attribute_Source_CanvasType extends Mage_Eav_Model_Entity_Attribute_Source_Abstract
{
    const T_SHIRT = 'T-SHIRT';
    const SKATEBOARD = 'SKATEBOARD';
    const GRIPTAPE = 'GRIPTAPE';
    const PANTS = 'PANTS';

    public function getAllOptions()
    {
        return [
            ['value' => '', 'label' => ''],
            ['value' => self::SKATEBOARD, 'label' => 'Skateboard'],
            ['value' => self::T_SHIRT,    'label' => 'T-Shirt'],
            ['value' => self::GRIPTAPE,   'label' => 'Griptape'],
            ['value' => self::PANTS,      'label' => 'Cuff (Pants)']
        ];
    }
}
