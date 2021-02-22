<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @category    Daddies
 * @package     CustomProduct
 * @copyright   Copyright (c) 2020 Guidance Solutions (http://www.guidance.com)
 */
class Daddies_CustomProduct_Model_Quasi_ImageLibrary extends Daddies_CustomProduct_Model_Quasi
{
    const TYPE_CODE = 'imglib';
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
     * @param SplFileInfo $file
     * @param int|null $sortOrder
     * @throws LogicException If tool is not saved
     */
    public function importImage(string $name, SplFileInfo $file, int $sortOrder = 0, string $artist = null)
    {
        $baseMedia = Mage::getBaseDir('media');
        $mediaPath = $this->getMediaPath();
        $mediaDir =  "$baseMedia/$mediaPath";

        if (!is_dir($mediaDir)) {
            $this->removeImages();
        }
        $fileName = uniqid('img', true) . '.' . $file->getExtension();
        copy($file->getRealPath(), "$mediaDir/$fileName");

        $this->_data[self::CONFIG][] = [
            self::NAME => $name,
            self::PATH => "$mediaPath/$fileName",
            self::SORT => $sortOrder,
            self::ARTIST => $artist,
        ];
        $this->_hasDataChanges = true;
    }

    /**
     * Removes all images from the library (from config and file system)
     */
    public function removeImages()
    {
        $this->_data[self::CONFIG] = [];
        $this->_hasDataChanges = true;
        $this->initMediaDirectory();
    }

    public function removeImage(int $index)
    {
        if (!isset($this->_data[self::CONFIG][$index])) {
            throw new OutOfBoundsException('Invalid index');
        }
        $filePath = Mage::getBaseDir('media') . '/' . $this->_data[self::CONFIG][$index][self::PATH];

        if (file_exists($filePath)) {
            unlink($filePath);
        }
        unset($this->_data[self::CONFIG][$index]);
        $this->_hasDataChanges = true;
    }

    public function updateImage(int $index, string $name = null, int $sortOrder = null, string $artist = null)
    {
        if (!isset($this->_data[self::CONFIG][$index])) {
            throw new OutOfBoundsException('Invalid index');
        }
        if (null !== $name) {
            $this->_data[self::CONFIG][$index][self::NAME] = $name;
        }
        if (null !== $sortOrder) {
            $this->_data[self::CONFIG][$index][self::SORT] = $sortOrder;
        }
        if (null !== $artist) {
            $this->_data[self::CONFIG][$index][self::ARTIST] = $artist;
        }
        $this->_hasDataChanges = true;
    }

    public function getToolConfig()
    {
        if (empty($this->_data[self::CONFIG])) {
            return parent::getToolConfig();
        }
        $config = [
            'sidebar' => [
                'columnsNum' => $this->getItemsPerRow(),
                'showInfo' => $this->shouldShowInfo(),
            ],
            'items' => [],
        ];
        foreach ($this->getSortedImages() as $image) {
            $config['items'][] = [
                'title' => $image[self::NAME],
                'content' => '/media/' . $image[self::PATH],
                'description' => $image[self::ARTIST] ?? '',
            ];
        }

        return $config;
    }

    public function getItemsPerRow()
    {
        return $this->_data[self::CONFIG][self::ITEMS_PER_ROW] ?? 1;
    }

    public function setItemsPerRow(int $numberOfItems = null)
    {
        if (null !== $numberOfItems && $numberOfItems < 1) {
            throw new InvalidArgumentException('Number of items should be positive integer or null');
        }
        $this->_data[self::CONFIG][self::ITEMS_PER_ROW] = $numberOfItems;

        return $this;
    }

    public function shouldShowInfo(): bool
    {
        return $this->_data[self::CONFIG][self::SHOW_INFO] ?? false;
    }

    public function setShouldShowInfo(bool $showInfo)
    {
        $this->_data[self::CONFIG][self::SHOW_INFO] = $showInfo;

        return $this;
    }

    public function getImages(): Daddies_CustomProduct_Model_Quasi_ImageLibrary_ImagesIterator
    {
        return new Daddies_CustomProduct_Model_Quasi_ImageLibrary_ImagesIterator(new ArrayIterator($this->_data[self::CONFIG]));
    }

    public function getSortedImages(): array
    {
        $images = [];

        foreach ($this->getImages() as $image) {
            $images[] = $image;
        }
        usort($images, function ($a, $b) {
            return $a[self::SORT] - $b[self::SORT];
        });

        return $images;
    }
}