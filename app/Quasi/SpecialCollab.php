<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @category    Daddies
 * @package     CustomProduct
 * @copyright   Copyright (c) 2020 Guidance Solutions (http://www.guidance.com)
 */
class Daddies_CustomProduct_Model_Quasi_SpecialCollab extends Daddies_CustomProduct_Model_Quasi_Image
{
    const TYPE_CODE = 'collab';
    const ARTBOARD = 'artboard';
    const SKIN = 'skin';
    const MOBILE_SKIN = 'mobile_skin';

    public function importArtboardImage(SplFileInfo $image)
    {
        return $this->importImage(self::ARTBOARD, $image);
    }

    public function importSkinImage(SplFileInfo $image)
    {
        return $this->importImage(self::SKIN, $image);
    }

    public function importMobileSkinImage(SplFileInfo $image)
    {
        return $this->importImage(self::MOBILE_SKIN, $image);
    }

    public function getToolConfig()
    {
        if (!is_array($this->_data[self::CONFIG])) {
            return parent::getToolConfig();
        }
        $mediaBase = Mage::getBaseUrl('media');

        return [
            'artboardImage' => $this->getImageUrl(self::ARTBOARD),
            'skinImage' => [
                'main' => $this->getImageUrl(self::SKIN),
                'mobile' => $this->getImageUrl(self::MOBILE_SKIN),
            ],
        ];
    }
}
