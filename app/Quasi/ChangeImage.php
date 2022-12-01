<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @category    Daddies
 * @package     CustomProduct
 * @copyright   Copyright (c) 2021 Guidance Solutions (http://www.guidance.com)
 */

namespace App\Quasi;

use Illuminate\Http\UploadedFile;

class ChangeImage extends Image
{
    const TYPE_CODE = 'image';
    const TYPE_NAME = 'Change Image';
    const MAIN = 'main';
    const FRAME = 'frame';

    public function importMainImage(UploadedFile $image)
    {
        return $this->importImage(self::MAIN, $image);
    }

    public function importFrameImage(UploadedFile $image)
    {
        return $this->importImage(self::FRAME, $image);
    }

    public function getToolConfig()
    {
        if (!is_array($this->config)) {
            return parent::getToolConfig();
        }

        return [
            'framePath' => $this->getImageUrl(self::FRAME),
            'image' => $this->getImageUrl(self::MAIN),
        ];
    }
}
