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

    public function getAllOptions()
    {
        return [
            ['value' => self::HORIZONTAL, 'label' => 'Horizontal'],
            ['value' => self::VERTICAL,   'label' => 'Vertical'],
        ];
    }
}
