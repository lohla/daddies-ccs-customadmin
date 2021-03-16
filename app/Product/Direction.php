<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @copyright   Copyright (c) 2021 Guidance Solutions (http://www.guidance.com)
 */
namespace App\Product;

class Direction
{
    const HORIZONTAL = 'horizontal';
    const VERTICAL = 'vertical';

    static public function getAllOptions()
    {
        return [
            '' => '',
            self::HORIZONTAL => 'Horizontal',
            self::VERTICAL => 'Vertical',
        ];
    }
}
