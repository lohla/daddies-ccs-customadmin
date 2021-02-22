<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @category    Daddies
 * @package     CustomProduct
 * @copyright   Copyright (c) 2020 Guidance Solutions (http://www.guidance.com)
 */
class Daddies_CustomProduct_Model_Quasi_Attribute_Source_Direction extends Mage_Eav_Model_Entity_Attribute_Source_Abstract
{
    const HORIZONTAL = 'horizontal';
    const VERTICAL = 'vertical';

    public function getAllOptions()
    {
        return [
            ['value' => '', 'label' => ''],
            ['value' => self::HORIZONTAL, 'label' => 'Horizontal'],
            ['value' => self::VERTICAL,   'label' => 'Vertical'],
        ];
    }
}
