<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @copyright   Copyright (c) 2021 Guidance Solutions (http://www.guidance.com)
 */
namespace App\Quasi;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

class ImageLibrary extends \App\Quasi
{
    const TYPE_CODE = 'imglib';
    const TYPE_NAME = 'Image Library';
    const NAME = 'name';
    const PATH = 'path';
    const SORT = 'sort';
    const ARTIST = 'artist';
    const ITEMS_PER_ROW = 'items_per_row';
    const SHOW_INFO = 'show_info';

    /**
     * Adds images to the library
     *
     * @param string $name
     * @param UploadedFile $file
     * @param int|null $sortOrder
     * @param string|null $artist
     * @throws \LogicException If tool is not saved
     */
    public function importImage(string $name, string $fileName, int $sortOrder = 0, ?string $artist = null)
    {
        $destination = $this->getMediaPath() . '/' . basename($fileName);

        if (!Storage::copy($fileName, $destination)) {
            throw new \InvalidArgumentException('Unable to import image file');
        }
        $config = $this->config;

        $config[uniqid('G', true)] = [
            self::NAME => $name,
            self::PATH => $destination,
            self::SORT => $sortOrder,
            self::ARTIST => $artist,
        ];
        $this->config = $config;
    }

    /**
     * Removes all images from the library (from config and file system)
     */
    public function removeImages()
    {
        $this->config = [];
        $this->initMediaDirectory();
    }

    public function removeImage(string $index)
    {
        if (!isset($this->config[$index])) {
            throw new \OutOfBoundsException('Invalid index');
        }
        Storage::delete($this->config[$index][self::PATH]);
        $config = $this->config;
        unset($config[$index]);
        $this->config = $config;
    }

    public function updateImage(string $index, string $name = null, int $sortOrder = null, string $artist = null)
    {
        if (!isset($this->config[$index])) {
            throw new \OutOfBoundsException('Invalid index');
        }
        $config = $this->config;

        if (null !== $name) {
            $config[$index][self::NAME] = $name;
        }
        if (null !== $sortOrder) {
            $config[$index][self::SORT] = $sortOrder;
        }
        if (null !== $artist) {
            $config[$index][self::ARTIST] = $artist;
        }
        $this->config = $config;
    }

    public function getToolConfig()
    {
        if (empty($this->config)) {
            return parent::getToolConfig();
        }
        $config = [
            'sidebar' => [
                'columnsNum' => $this->getItemsPerRow(),
                'showInfo' => $this->shouldShowInfo(),
            ],
            'items' => [],
        ];
        foreach ($this->getSortedImages() as $key => $image) {
            $config['items'][] = [
                'title' => $image[self::NAME],
                'content' => url('storage/' . $image[self::PATH]),
                'description' => $image[self::ARTIST] ?? '',
                'index' => $key,
            ];
        }

        return $config;
    }

    public function getItemsPerRow()
    {
        return $this->config[self::ITEMS_PER_ROW] ?? 1;
    }

    public function setItemsPerRow(?int $numberOfItems = null)
    {
        if (null !== $numberOfItems && $numberOfItems < 1) {
            throw new \InvalidArgumentException('Number of items should be positive integer or null');
        }
        $this->setConfig(self::ITEMS_PER_ROW, $numberOfItems);

        return $this;
    }

    public function shouldShowInfo(): bool
    {
        return $this->config[self::SHOW_INFO] ?? false;
    }

    public function setShouldShowInfo(bool $showInfo)
    {
        $this->setConfig(self::SHOW_INFO, $showInfo);

        return $this;
    }

    public function getImages(): ImageLibrary\ImagesIterator
    {
        return new ImageLibrary\ImagesIterator(new \ArrayIterator($this->config));
    }

    public function getSortedImages(): array
    {
        $images = [];

        foreach ($this->getImages() as $key => $image) {
            $images[$key] = $image;
        }
        uasort($images, function ($a, $b) {
            return $a[self::SORT] - $b[self::SORT];
        });

        return $images;
    }
}
