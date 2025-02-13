<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @copyright   Copyright (c) 2021 Guidance Solutions (http://www.guidance.com)
 */
namespace App\Product;

class CanvasType
{
    const SKATEBOARD = 'SKATEBOARD';
    const CRUISER = 'CRUISER';
    const MINIDECK = 'MINIDECK';
    const DROP_THROUGH = 'DROP_THROUGH';
    const PINTAIL = 'PINTAIL';
    const EGG1_SHAPE = 'EGG1_SHAPE';
    const SHP1_SHAPE = 'SHP1_SHAPE';
    const GRIPTAPE = 'GRIPTAPE';
    const TOP_GRAPHIC = 'TOP_GRAPHIC';
    const T_SHIRT = 'T-SHIRT';
    const T_SHIRT_BACK = 'T-SHIRT-BACK';
    const T_SHIRT_FULL = 'T-SHIRT-FULL';
    const T_SHIRT_FRONT_BACK = 'T-SHIRT-FRONT-BACK';
    const HOODIE = 'HOODIE';
    const HOODIE_BACK = 'HOODIE-BACK';
    const HOODIE_FULL = 'HOODIE-FULL';
    const HOODIE_FRONT_BACK = 'HOODIE-FRONT-BACK';
    const LONG_SLEEVE = 'LONG-SLEEVE';
    const LONG_SLEEVE_BACK = 'LONG-SLEEVE-BACK';
    const LONG_SLEEVE_FULL = 'LONG-SLEEVE-FULL';
    const LONG_SLEEVE_FRONT_BACK = 'LONG-SLEEVE-FRONT-BACK';
    const PANTS = 'PANTS';

    static public function getAllOptions()
    {
        return [
            '' => '',
            self::SKATEBOARD => __('Skateboard'),
            self::CRUISER => __('Cruiser'),
            self::MINIDECK => __('7" Mini Deck'),
            self::DROP_THROUGH => __('Drop through'),
            self::PINTAIL => __('Pintail'),
            self::EGG1_SHAPE => __('EGG1 Shape'),
            self::SHP1_SHAPE => __('SHP1 Shape'),
            self::GRIPTAPE => __('Griptape'),
            self::T_SHIRT => __('T-Shirt - Front'),
            self::T_SHIRT_BACK => __('T-Shirt - Back'),
            self::T_SHIRT_FULL => __('T-Shirt - All'),
            self::T_SHIRT_FRONT_BACK => __('T-Shirt - Front/Back'),
            self::HOODIE => __('Hoodie - Front'),
            self::HOODIE_BACK => __('Hoodie - Back'),
            self::HOODIE_FULL => __('Hoodie - All'),
            self::HOODIE_FRONT_BACK => __('Hoodie - Front/Back'),
            self::LONG_SLEEVE => __('L/S T-Shirt - Front'),
            self::LONG_SLEEVE_BACK => __('L/S T-Shirt - Back'),
            self::LONG_SLEEVE_FULL => __('L/S T-Shirt - All'),
            self::LONG_SLEEVE_FRONT_BACK => __('L/S T-Shirt - Front/Back'),
            self::PANTS => __('Cuff (Pants)'),
        ];
    }
}
