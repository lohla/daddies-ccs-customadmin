<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @copyright   Copyright (c) 2021 Guidance Solutions (http://www.guidance.com)
 */
namespace App\Product;

class CanvasType
{
    const T_SHIRT = 'T-SHIRT';
    const SKATEBOARD = 'SKATEBOARD';
    const GRIPTAPE = 'GRIPTAPE';
    const PANTS = 'PANTS';

    public function getAllOptions()
    {
        return [
            ['value' => self::SKATEBOARD, 'label' => 'Skateboard'],
            ['value' => self::T_SHIRT,    'label' => 'T-Shirt'],
            ['value' => self::GRIPTAPE,   'label' => 'Griptape'],
            ['value' => self::PANTS,      'label' => 'Cuff (Pants)']
        ];
    }
}
