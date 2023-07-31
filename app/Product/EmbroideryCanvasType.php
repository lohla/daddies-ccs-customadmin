<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @copyright   Copyright (c) 2023 Guidance Solutions (http://www.guidance.com)
 */
namespace App\Product;

class EmbroideryCanvasType
{
    const HAT_FRONT = 'HAT-FRONT';
    const HAT_FRONT_BACK = 'HAT-FRONT-BACK';
    const HAT_FULL = 'HAT-FULL';
    const HAT_RIGHT_LEFT = 'HAT-RIGHT-LEFT';
    const HAT_LEFT = 'HAT-LEFT';
    const HAT_RIGHT = 'HAT-RIGHT';
    const HAT_RIGHT_LEFT_BACK = 'HAT-RIGHT-LEFT-BACK';
    const WORK_SHIRT = 'WORK-SHIRT';

    static public function getAllOptions()
    {
        return [
            '' => '',
            self::HAT_FRONT => __('Hat - Front'),
            self::HAT_FRONT_BACK => __('Hat - Front/Back'),
            self::HAT_FULL => __('Hat - Full'),
            self::HAT_RIGHT_LEFT => __('Hat - Both Sides'),
            self::HAT_LEFT => __('Hat - Left Side'),
            self::HAT_RIGHT => __('Hat - Right Side'),
            self::HAT_RIGHT_LEFT_BACK => __('Hat - Sides + Back'),
            self::WORK_SHIRT => __('Work Shirt')
        ];
    }
}
