<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @copyright   Copyright (c) 2021 Guidance Solutions (http://www.guidance.com)
 */
namespace App\Quasi;

class EditText extends \App\Quasi\Image
{
    const TYPE_CODE = 'text';
    const FONT = 'font';
    const COLOR = 'color';
    const FAMILY = 'family';
    const SIZE = 'size';
    const BOLD = 'b';
    const ITALIC = 'i';
    const UNDERLINE = 'u';
    const ITEMS = 'items';
    const TITLE = 'title';
    const IMAGE_POSITION = 'image_position';
    const IMAGE_NAME = 'main';
    const PREVIEW_NAME = 'preview';

    public function __construct(array $attributes = [])
    {
        parent::__construct($attributes);

        $this->resetConfig();
    }

    public function resetConfig()
    {
        $this->config = [
            self::FONT => [
                self::COLOR => null,
                self::FAMILY => null,
                self::SIZE => null,
                self::BOLD => null,
                self::ITALIC => null,
                self::UNDERLINE => null,
            ],
            self::ITEMS => [],
            self::IMAGE_POSITION => ['x' => null, 'y' => null, 'w' => null, 'h' => null],
        ];

        return $this;
    }

    public function setFontStyle(string $family, string $color, int $size, bool $bold, bool $italic, bool $underline)
    {
        $this->config[self::FONT] = [
            self::COLOR => $color,
            self::FAMILY => $family,
            self::SIZE => $size,
            self::BOLD => $bold,
            self::ITALIC => $italic,
            self::UNDERLINE => $underline,
        ];

        return $this;
    }

    public function addText(string $title, int $x, int $y)
    {
        $this->config[self::ITEMS][] = [
            self::TITLE => $title,
            'x' => $x,
            'y' => $y,
        ];

        return $this;
    }

    public function importMainImage(\SplFileInfo $image)
    {
        $this->importImage(self::IMAGE_NAME, $image);

        return $this;
    }

    public function importPreviewImage(string $image)
    {
        $this->importImage(self::PREVIEW_NAME, $image);

        return $this;
    }

    public function setMainImagePosition(int $x, int $y)
    {
        $this->config[self::IMAGE_POSITION]['x'] = $x;
        $this->config[self::IMAGE_POSITION]['y'] = $y;

        return $this;
    }

    public function setMainImageSize(int $w, int $h)
    {
        $this->config[self::IMAGE_POSITION]['w'] = $w;
        $this->config[self::IMAGE_POSITION]['h'] = $h;

        return $this;
    }

    public function getMainImagePath()
    {
        return $this->getImagePath(self::IMAGE_NAME);
    }

    public function getPreviewImagePath()
    {
        return $this->getImagePath(self::PREVIEW_NAME);
    }

    public function getMainImageUrl()
    {
        return $this->getImageUrl(self::IMAGE_NAME);
    }

    public function getPreviewImageUrl()
    {
        return $this->getImageUrl(self::PREVIEW_NAME);
    }

    public function getToolConfig()
    {
        if (!is_array($this->config)) {
            return parent::getToolConfig();
        }
        $cfg = $this->config;

        $toolConfig = [
            'style' => [
                'color'      => $cfg[self::FONT][self::COLOR],
		        'fontFamily' => $cfg[self::FONT][self::FAMILY],
		        'fontSize'   => $cfg[self::FONT][self::SIZE],
                'bold'       => $cfg[self::FONT][self::BOLD],
                'italic'     => $cfg[self::FONT][self::ITALIC],
		        'underline'  => $cfg[self::FONT][self::UNDERLINE],
            ],
            'items' => [],
        ];
        foreach ($cfg[self::ITEMS] as $item) {
            $toolConfig['items'][] = [
                'text'  => $item[self::TITLE],
                'x'     => $item['x'],
                'y'     => $item['y'],
            ];
        }
        $mainImageUrl = $this->getMainImageUrl();

        if ($mainImageUrl) {
            $toolConfig['image'] = [
                'path' => $mainImageUrl,
                'size' => [
                    'width' => $cfg[self::IMAGE_POSITION]['w'],
                    'height' => $cfg[self::IMAGE_POSITION]['h'],
                ],
                'position' => [
                    'x' => $cfg[self::IMAGE_POSITION]['x'],
                    'y' => $cfg[self::IMAGE_POSITION]['y'],
                ],
            ];
        }
        $previewImageUrl = $this->getPreviewImageUrl();

        if ($previewImageUrl) {
            $toolConfig['params']['preview'] = $previewImageUrl;
        }

        return $toolConfig;
    }
}
