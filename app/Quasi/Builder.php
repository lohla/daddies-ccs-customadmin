<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @copyright   Copyright (c) 2021 Guidance Solutions (http://www.guidance.com)
 */

namespace App\Quasi;

class Builder extends \Illuminate\Database\Eloquent\Builder
{
    public function hydrate(array $items)
    {
        return parent::hydrate($items);
    }
}
