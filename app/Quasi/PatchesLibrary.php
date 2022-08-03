<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @copyright   Copyright (c) 2022 Guidance Solutions (http://www.guidance.com)
 */
namespace App\Quasi;

class PatchesLibrary extends \App\Quasi\ImageLibrary
{
    const TYPE_CODE = 'patcheslib';
    const TYPE_NAME = 'Patches Library';
    const NAME = 'name';
    const PATH = 'path';
    const SORT = 'sort';
    const ITEMS_PER_ROW = 'items_per_row';

    public function getToolConfig()
    {
        if (empty($this->config)) {
            return parent::getToolConfig();
        }
        $config = [
            'sidebar' => [
                'columnsNum' => $this->getItemsPerRow()
            ],
            'items' => [],
        ];
        foreach ($this->getSortedImages() as $key => $image) {
            $config['items'][] = [
                'title' => $image[self::NAME],
                'content' => url('storage/' . $image[self::PATH]),
                'index' => $key,
            ];
        }

        return $config;
    }

    public function shouldShowInfo(): bool
    {
        return false;
    }

    public function setShouldShowInfo(bool $showInfo)
    {
        return $this;
    }
}
