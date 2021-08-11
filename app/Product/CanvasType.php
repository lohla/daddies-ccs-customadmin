<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @copyright   Copyright (c) 2021 Guidance Solutions (http://www.guidance.com)
 */
namespace App\Product;

class CanvasType
{
    const SKATEBOARD = 'SKATEBOARD';
    const GRIPTAPE = 'GRIPTAPE';
    const T_SHIRT = 'T-SHIRT';
    const HOODIE = 'HOODIE';
    const LONG_SLEEVE = 'LONG-SLEEVE';
    const TOP_GRAPHIC = 'TOP_GRAPHIC';
    const PANTS = 'PANTS';

    static public function getAllOptions()
    {
        return [
            '' => '',
            self::SKATEBOARD => 'Skateboard',
            self::GRIPTAPE => 'Griptape',
            self::T_SHIRT => 'T-Shirt',
            self::HOODIE => 'Hoodie',
            self::LONG_SLEEVE => 'Long Sleeve',
            self::PANTS => 'Cuff (Pants)',
        ];
    }
}
