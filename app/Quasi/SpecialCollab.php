<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @copyright   Copyright (c) 2021 Guidance Solutions (http://www.guidance.com)
 */
namespace App\Quasi;

use Illuminate\Http\UploadedFile;

class SpecialCollab extends Image
{
    const TYPE_CODE = 'collab';
    const TYPE_NAME = 'Special Collaboration';
    const ARTBOARD = 'artboard';
    const SKIN = 'skin';
    const MOBILE_SKIN = 'mobile_skin';

    public function importArtboardImage(UploadedFile $image)
    {
        return $this->importImage(self::ARTBOARD, $image);
    }

    public function importSkinImage(UploadedFile $image)
    {
        return $this->importImage(self::SKIN, $image);
    }

    public function importMobileSkinImage(UploadedFile $image)
    {
        return $this->importImage(self::MOBILE_SKIN, $image);
    }

    public function getToolConfig()
    {
        if (!is_array($this->config)) {
            return parent::getToolConfig();
        }

        return [
            'artboardImage' => $this->getImageUrl(self::ARTBOARD),
            'skinImage' => [
                'main' => $this->getImageUrl(self::SKIN),
                'mobile' => $this->getImageUrl(self::MOBILE_SKIN),
            ],
        ];
    }
}
