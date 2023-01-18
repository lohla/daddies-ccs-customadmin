<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @copyright   Copyright (c) 2021 Guidance Solutions (http://www.guidance.com)
 */
namespace App\Product;

class PatchesCanvasType
{
    const PANTS_FRONT_BACK = 'PANTS-FRONT-BACK';
    const CHINOS_FRONT_BACK = 'CHINOS-FRONT-BACK';
    const HAT_FRONT = 'HAT-FRONT';

    static public function getAllOptions()
    {
        return [
            '' => '',
            self::PANTS_FRONT_BACK => __('Pants - Front/Back'),
            self::CHINOS_FRONT_BACK => __('Chinos - Front/Back'),
            self::HAT_FRONT => __('Hat - Front'),
        ];
    }
}
