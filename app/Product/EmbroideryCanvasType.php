<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @copyright   Copyright (c) 2023 Guidance Solutions (http://www.guidance.com)
 */
namespace App\Product;

class EmbroideryCanvasType
{
    const HAT_FULL = 'HAT-FULL';
    const HAT_FRONT_BACK = 'HAT-FRONT-BACK';

    static public function getAllOptions()
    {
        return [
            '' => '',
            self::HAT_FULL => __('Hat - Full'),
            self::HAT_FRONT_BACK => __('Hat - Front/Back')
        ];
    }
}
