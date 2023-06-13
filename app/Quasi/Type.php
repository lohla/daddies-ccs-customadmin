<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @category    Daddies
 * @package     CustomProduct
 * @copyright   Copyright (c) 2021 Guidance Solutions (http://www.guidance.com)
 */
namespace App\Quasi;

class Type
{
    protected $map = [
        ChangeImage::TYPE_CODE => [
            ChangeImage::TYPE_NAME,// Name
            ChangeImage::class,    // Class
            'quasi.change_image',  // Template
            'changeImage',         // JS name
            true,                  // Product level configurable
        ],
        EditText::TYPE_CODE => [
            EditText::TYPE_NAME,
            EditText::class,
            'quasi.change_text',
            'changeText',
            true,
        ],
        ColorByNumber::TYPE_CODE => [
            ColorByNumber::TYPE_NAME,
            ColorByNumber::class,
            'quasi.color_by_number',
            'colorByNumber',
            true,
        ],
        ImageLibrary::TYPE_CODE => [
            ImageLibrary::TYPE_NAME,
            ImageLibrary::class,
            'quasi.image_library',
            'imageLibrary',
            false,
        ],
        SpecialCollab::TYPE_CODE => [
            SpecialCollab::TYPE_NAME,
            SpecialCollab::class,
            'quasi.special_collab',
            'specialCollab',
            false,
        ],
        PatchesLibrary::TYPE_CODE => [
            PatchesLibrary::TYPE_NAME,
            PatchesLibrary::class,
            'quasi.patches_library',
            'patchesLibrary',
            false,
        ],
        EmbroideriesLibrary::TYPE_CODE => [
            EmbroideriesLibrary::TYPE_NAME,
            EmbroideriesLibrary::class,
            'quasi.embroideries_library',
            'embroideriesLibrary',
            false,
        ],
    ];

    /**
     * Returns type name by code
     *
     * @param string $code Code
     * @return string Model name
     * @throws \InvalidArgumentException On invalid type code
     */
    public function getNameByCode(string $code): string
    {
        return $this->mapByIndex($code, 0);
    }

    /**
     * Returns type model name by code
     *
     * @param string $code Code
     * @return string Model name
     * @throws \InvalidArgumentException On invalid type code
     */
    public function getClassNameByCode(string $code): string
    {
        return $this->mapByIndex($code, 1);
    }

    /**
     * Returns template name by code
     *
     * @param string $code Code
     * @return string Blade template name
     * @throws \InvalidArgumentException On invalid type code
     */
    public function getTemplateByCode(string $code): string
    {
        return $this->mapByIndex($code, 2);
    }

    public function getJsNameByCode(string $code): string
    {
        return $this->mapByIndex($code,3);
    }

    public function isProductLevelConfigurable($code): bool
    {
        return $this->mapByIndex($code, 4);
    }

    protected function mapByIndex(string $code, int $index)
    {
        if (!isset($this->map[$code][$index])) {
            throw new \InvalidArgumentException('Invalid type code');
        }

        return $this->map[$code][$index];
    }
}
