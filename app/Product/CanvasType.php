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
    const TOP_GRAPHIC = 'TOP_GRAPHIC';
    const GRIPTAPE = 'GRIPTAPE';
    const PANTS = 'PANTS';

    static public function getAllOptions()
    {
        return [
            '' => '',
            self::SKATEBOARD => 'Skateboard',
            self::T_SHIRT => 'T-Shirt',
            self::GRIPTAPE => 'Griptape',
            self::PANTS => 'Cuff (Pants)',
        ];
    }
}
