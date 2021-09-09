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
    const T_SHIRT_FULL = 'T-SHIRT-FULL';
    const HOODIE_FULL = 'HOODIE-FULL';
    const LONG_SLEEVE_FULL = 'LONG-SLEEVE-FULL';
    const TOP_GRAPHIC = 'TOP_GRAPHIC';
    const PANTS = 'PANTS';

    static public function getAllOptions()
    {
        return [
            '' => '',
            self::SKATEBOARD => __('Skateboard'),
            self::GRIPTAPE => __('Griptape'),
            self::T_SHIRT => __('T-Shirt'),
            self::HOODIE => __('Hoodie'),
            self::LONG_SLEEVE => __('Long Sleeve'),
            self::T_SHIRT_FULL => __('Total T-Shirt'),
            self::HOODIE_FULL => __('Total Hoodie'),
            self::LONG_SLEEVE_FULL => __('Total Long Sleeve'),
            self::PANTS => __('Cuff (Pants)'),
        ];
    }
}
