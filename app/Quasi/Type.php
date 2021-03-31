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
            'Change Image',        // Name
            ChangeImage::class,    // Class
            'quasi.change_image',        // Template
        ],
        EditText::TYPE_CODE => [
            'Change Text',
            EditText::class,
            'quasi.change_text',
        ],
        ColorByNumber::TYPE_CODE => [
            'Color by Number',
            ColorByNumber::class,
            'quasi.color_by_number',
        ],
        ImageLibrary::TYPE_CODE => [
            'Image Library',
            ImageLibrary::class,
            'quasi.image_library',
        ],
        SpecialCollab::TYPE_CODE => [
            'Special Collaboration',
            SpecialCollab::class,
            'quasi.special_collab',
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

    protected function mapByIndex(string $code, int $index)
    {

        if (!isset($this->map[$code][$index])) {
            throw new \InvalidArgumentException('Invalid type code');
        }

        return $this->map[$code][$index];
    }
}
