<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @copyright   Copyright (c) 2021 Guidance Solutions (http://www.guidance.com)
 */
namespace App;

use Illuminate\Database\Eloquent\Model;
use App\Product\CanvasType;
use App\Product\Direction;
use App\Product\PatchesCanvasType;
use App\Product\EmbroideryCanvasType;
use Illuminate\Support\Facades\Storage;

class Product extends Model
{
    protected $table = 'product';
    protected $guarded = [];

    protected $casts = [
        'export_with_background' => 'boolean',
        'color_by_number' => 'array',
        'image_library' => 'array',
        'special_collab' => 'array',
        'change_image' => 'array',
        'edit_text' => 'array',
        'ai_image' => 'array',
        'custom_top' => 'array',
        'custom_top_ai_image' => 'array',
        'patches_library_tool' => 'array',
        'embroidery_export_with_bg' => 'boolean',
        'embroidery_text_tool' => 'array',
        'embroidery_icons_tool' => 'array',
        'embroidery_colors' => 'array'
    ];

    public function getToolOptions(): array
    {
        if (!$this->canvas_type)
            return [];

        $options = [];
        $options['type'] = $this->canvas_type;
        $options['direction'] = $this->init_direct;
        $options['background'] = $this->init_back_color;
        $options['exportWithBackground'] = $this->export_with_background;

        $options['preview'] = ($this->show_preview_image && $this->preview_image)
            ? asset('storage/' . $this->preview_image)
            : false;

        $options['faqContentBaseUrl'] = $this->getFaqContentBaseUrl($this->canvas_type);

        $options['tools'] = [
            'artboardDirection' => true,
            'layersList' => (bool)$this->show_layers_list,
            'backgroundSelector' => $this->enable_background ? ['type' => 'simple', 'label' => null] : false,
            'addImage' => (bool)$this->enable_add_image,
            'addText' => (bool)$this->enable_add_text,
            'itemsLibrary' => $this->getToolConfig($this->image_library),
            'collabConfig' => $this->getToolConfig($this->special_collab),
            'customImageChange' => $this->getChangeImageConfig(),
            'customText' => $this->getEditTextConfig(),
            'aiImage' => $this->getToolConfigWithEnabledFlag($this->ai_image),
        ];
        $cbn = $this->getColorByNumberConfig();

        if ($cbn) {
            $key = $cbn['view'] === Quasi\ColorByNumber::VIEW_AREA ? 'colorByArea' : 'colorByNumber';
            $options['tools'][$key] = $cbn;
        }
        $options['button_create_text'] = __('Customize Your Graphic');
        $options['button_edit_text'] = __('Edit Your Graphic');
        $options['required'] = false;

        // Set specific options based on Type
        switch ($options['type']) {
            case CanvasType::SKATEBOARD:
            case CanvasType::CRUISER:
            case CanvasType::MINIDECK:
            case CanvasType::DROP_THROUGH:
            case CanvasType::PINTAIL:
                $options['button_create_text'] = __('Customize Your Board');
                $options['button_edit_text'] = __('Edit Graphic');
                $options['required'] = true;
                break;

            case CanvasType::GRIPTAPE:
                $options['required'] = true;
                if (is_null($options['background']) || empty($options['background'])) {
                    $options['background'] = '#000000';
                }
                break;

            case CanvasType::T_SHIRT:
            case CanvasType::HOODIE:
            case CanvasType::LONG_SLEEVE:
            case CanvasType::T_SHIRT_BACK:
            case CanvasType::HOODIE_BACK:
            case CanvasType::LONG_SLEEVE_BACK:
                $options['required'] = true;
                $options['direction'] = Direction::VERTICAL;
                $options['tools']['artboardDirection'] = false;
                $this->setCustomBackgroundConfig($options);
                break;

            case CanvasType::T_SHIRT_FULL:
                $options['required'] = true;
                $options['direction'] = Direction::VERTICAL;
                $options['tools']['artboardDirection'] = false;
                $this->setCustomBackgroundConfig($options);

                $options['tabs'] = [
                    [
                        "name" => "front",
                        "title" => __("Front"),
                        "fullTitle" => __("T-Shirt Front"),
                        "image" => $this->getSkinUrl('images/quasi-tabs/tshirt-front.png'),
                        "preview" => null
                    ],
                    [
                        "name" => "back",
                        "title" => __("Back"),
                        "fullTitle" => __("T-Shirt Back"),
                        "image" => $this->getSkinUrl('images/quasi-tabs/tshirt-back.png'),
                        "preview" => null
                    ],
                    [
                        "name" => "right-sleeve",
                        "title" => __("Right Sleeve"),
                        "fullTitle" => __("Right Sleeve"),
                        "image" => $this->getSkinUrl('images/quasi-tabs/tshirt-right.png'),
                        "preview" => null
                    ],
                    [
                        "name" => "left-sleeve",
                        "title" => __("Left Sleeve"),
                        "fullTitle" => __("Left Sleeve"),
                        "image" => $this->getSkinUrl('images/quasi-tabs/tshirt-left.png'),
                        "preview" => null
                    ]
                ];
                break;

            case CanvasType::T_SHIRT_FRONT_BACK:
                $options['required'] = true;
                $options['direction'] = Direction::VERTICAL;
                $options['tools']['artboardDirection'] = false;
                $this->setCustomBackgroundConfig($options);

                $options['tabs'] = [
                    [
                        "name" => "front",
                        "title" => __("Front"),
                        "fullTitle" => __("T-Shirt Front"),
                        "image" => $this->getSkinUrl('images/quasi-tabs/tshirt-front.png'),
                        "preview" => null
                    ],
                    [
                        "name" => "back",
                        "title" => __("Back"),
                        "fullTitle" => __("T-Shirt Back"),
                        "image" => $this->getSkinUrl('images/quasi-tabs/tshirt-back.png'),
                        "preview" => null
                    ]
                ];
                break;

            case CanvasType::HOODIE_FULL:
                $options['required'] = true;
                $options['direction'] = Direction::VERTICAL;
                $options['tools']['artboardDirection'] = false;
                $this->setCustomBackgroundConfig($options);

                $options['tabs'] = [
                    [
                        "name" => "front",
                        "title" => __("Front"),
                        "fullTitle" => __("Hoodie Front"),
                        "image" => $this->getSkinUrl('images/quasi-tabs/hoodie-front.png'),
                        "preview" => null
                    ],
                    [
                        "name" => "back",
                        "title" => __("Back"),
                        "fullTitle" => __("Hoodie Back"),
                        "image" => $this->getSkinUrl('images/quasi-tabs/hoodie-back.png'),
                        "preview" => null
                    ],
                    [
                        "name" => "right-sleeve",
                        "title" => __("Right Sleeve"),
                        "fullTitle" => __("Right Sleeve"),
                        "image" => $this->getSkinUrl('images/quasi-tabs/hoodie-right.png'),
                        "preview" => null
                    ],
                    [
                        "name" => "left-sleeve",
                        "title" => __("Left Sleeve"),
                        "fullTitle" => __("Left Sleeve"),
                        "image" => $this->getSkinUrl('images/quasi-tabs/hoodie-left.png'),
                        "preview" => null
                    ]
                ];
                break;

            case CanvasType::HOODIE_FRONT_BACK:
                $options['required'] = true;
                $options['direction'] = Direction::VERTICAL;
                $options['tools']['artboardDirection'] = false;
                $this->setCustomBackgroundConfig($options);

                $options['tabs'] = [
                    [
                        "name" => "front",
                        "title" => __("Front"),
                        "fullTitle" => __("Hoodie Front"),
                        "image" => $this->getSkinUrl('images/quasi-tabs/hoodie-front.png'),
                        "preview" => null
                    ],
                    [
                        "name" => "back",
                        "title" => __("Back"),
                        "fullTitle" => __("Hoodie Back"),
                        "image" => $this->getSkinUrl('images/quasi-tabs/hoodie-back.png'),
                        "preview" => null
                    ]
                ];
                break;

            case CanvasType::LONG_SLEEVE_FULL:
                $options['required'] = true;
                $options['direction'] = Direction::VERTICAL;
                $options['tools']['artboardDirection'] = false;
                $this->setCustomBackgroundConfig($options);

                $options['tabs'] = [
                    [
                        "name" => "front",
                        "title" => __("Front"),
                        "fullTitle" => __("Long Sleeve Front"),
                        "image" => $this->getSkinUrl('images/quasi-tabs/long-sleeve-front.png'),
                        "preview" => null
                    ],
                    [
                        "name" => "back",
                        "title" => __("Back"),
                        "fullTitle" => __("Long Sleeve Back"),
                        "image" => $this->getSkinUrl('images/quasi-tabs/long-sleeve-back.png'),
                        "preview" => null
                    ],
                    [
                        "name" => "right-sleeve",
                        "title" => __("Right Sleeve"),
                        "fullTitle" => __("Right Sleeve"),
                        "image" => $this->getSkinUrl('images/quasi-tabs/long-sleeve-right.png'),
                        "preview" => null
                    ],
                    [
                        "name" => "left-sleeve",
                        "title" => __("Left Sleeve"),
                        "fullTitle" => __("Left Sleeve"),
                        "image" => $this->getSkinUrl('images/quasi-tabs/long-sleeve-left.png'),
                        "preview" => null
                    ]
                ];
                break;

            case CanvasType::LONG_SLEEVE_FRONT_BACK:
                $options['required'] = true;
                $options['direction'] = Direction::VERTICAL;
                $options['tools']['artboardDirection'] = false;
                $this->setCustomBackgroundConfig($options);

                $options['tabs'] = [
                    [
                        "name" => "front",
                        "title" => __("Front"),
                        "fullTitle" => __("Long Sleeve Front"),
                        "image" => $this->getSkinUrl('images/quasi-tabs/long-sleeve-front.png'),
                        "preview" => null
                    ],
                    [
                        "name" => "back",
                        "title" => __("Back"),
                        "fullTitle" => __("Long Sleeve Back"),
                        "image" => $this->getSkinUrl('images/quasi-tabs/long-sleeve-back.png'),
                        "preview" => null
                    ]
                ];
                break;

            case CanvasType::PANTS:
                $options['required'] = true;
                $options['button_create_text'] = __('Customize Cuff Print');
                $options['button_edit_text'] = __('Edit Cuff Print');
                $options['direction'] = Direction::VERTICAL;
                $options['tools']['artboardDirection'] = false;
                $options['tools']['artistSeries'] = false;
                $this->setCustomBackgroundConfig($options);

                $options['tabs'] = [
                    [
                        "name" => "left-front",
                        "title" => __("Left Leg front"),
                        "fullTitle" => __("Front of left leg"),
                        "image" => $this->getSkinUrl('images/quasi-tabs/cuff-left-back.png'),
                        "preview" => null
                    ],
                    [
                        "name" => "left-back",
                        "title" => __("Left Leg back"),
                        "fullTitle" => __("Back of left leg"),
                        "image" => $this->getSkinUrl('images/quasi-tabs/cuff-left-back.png'),
                        "preview" => null
                    ],
                    [
                        "name" => "right-front",
                        "title" => __("Right Leg front"),
                        "fullTitle" => __("Front of right leg"),
                        "image" => $this->getSkinUrl('images/quasi-tabs/cuff-right-front.png'),
                        "preview" => null
                    ],
                    [
                        "name" => "right-back",
                        "title" => __("Right Leg back"),
                        "fullTitle" => __("Back of right leg"),
                        "image" => $this->getSkinUrl('images/quasi-tabs/cuff-right-back.png'),
                        "preview" => null
                    ]
                ];
                break;
        } // switch ($options['type']) {

        return $options;
    }

    public function getCustomTopToolOptions(): array
    {
        $options = [];
        $options['type'] = CanvasType::TOP_GRAPHIC;
        $options['direction'] = Direction::VERTICAL;
        $options['background'] = null;
        $options['exportWithBackground'] = true;
        $options['faqContentBaseUrl'] = $this->getFaqContentBaseUrl(CanvasType::TOP_GRAPHIC);

        $options['tools'] = [
            'addImage' => (bool)$this->custom_add_image,
            'addText' => (bool)$this->custom_add_text,
            'itemsLibrary' => $this->isCustomTopToolEnabled() ? $this->getToolConfig($this->custom_top) : false,
            'artistSeries' => false,
            'artboardDirection' => false,
            'backgroundSelector' => false,
            'colorByNumber' => false,
            'collabConfig' => false,
            'customImageChange' => false,
            'customText' => false,
            'aiImage' => $this->getToolConfigWithEnabledFlag($this->custom_top_ai_image),
        ];

        return $options;
    }

    public function getPatchesToolOptions(): array
    {
        $options = [];
        $options['type'] = $this->patches_canvas_type;
        $options['direction'] = Direction::VERTICAL;
        $options['background'] = null;
        $options['exportWithBackground'] = true;
        $options['faqContentBaseUrl'] = $this->getFaqContentBaseUrl($this->patches_canvas_type, 'patches');

        $options['tools'] = [
            'artboardDirection' => false,
            'layersList' => true,
            'backgroundSelector' => $this->patches_enable_background ? ['type' => 'simple', 'label' => null] : false,
            'customPatch' => (bool)$this->patches_enable_custom_tool,
            'patchesLibrary' => $this->isPatchesToolEnabled() ? $this->getToolConfig($this->patches_library_tool) : false,
        ];
        $options['button_create_text'] = __('Customize Patches');
        $options['button_edit_text'] = __('Edit Patches');
        $options['required'] = false;


        // Set specific options based on Type
        switch ($options['type']) {
            case PatchesCanvasType::PANTS_FRONT_BACK:
                $options['required'] = true;
                $options['direction'] = Direction::VERTICAL;
                $this->setPatchesBackgroundConfig($options);

                $options['tabs'] = [
                    [
                        "name" => "front",
                        "title" => __("Pants Front"),
                        "fullTitle" => __("Pants Front"),
                        "image" => $this->getSkinUrl('images/quasi-tabs/pants-front.png')
                    ],
                    [
                        "name" => "back",
                        "title" => __("Pants Back"),
                        "fullTitle" => __("Pants Back"),
                        "image" => $this->getSkinUrl('images/quasi-tabs/pants-back.png')
                    ]
                ];
                break;
            case PatchesCanvasType::CHINOS_FRONT_BACK:
                $options['required'] = true;
                $options['direction'] = Direction::VERTICAL;
                $this->setPatchesBackgroundConfig($options);

                $options['tabs'] = [
                    [
                        "name" => "front",
                        "title" => __("Chinos Front"),
                        "fullTitle" => __("Chinos Front"),
                        "image" => $this->getSkinUrl('images/quasi-tabs/chinos-front.png')
                    ],
                    [
                        "name" => "back",
                        "title" => __("Chinos Back"),
                        "fullTitle" => __("Chinos Back"),
                        "image" => $this->getSkinUrl('images/quasi-tabs/chinos-back.png')
                    ]
                ];
                break;
            case PatchesCanvasType::HAT_FRONT:
                $options['required'] = true;
                $options['direction'] = Direction::VERTICAL;
                $this->setPatchesBackgroundConfig($options);
                break;

        }

        return $options;
    }

    public function getEmbroideryToolOptions(): array
    {
        $options = [];
        $options['type'] = $this->embroidery_canvas_type;
        $options['direction'] = Direction::VERTICAL;
        $options['background'] = null;
        $options['exportWithBackground'] = $this->embroidery_export_with_bg;
        $options['faqContentBaseUrl'] = $this->getFaqContentBaseUrl($this->embroidery_canvas_type, 'embroidery');
        $options['colorPalette'] = $this->getEmbroideryColorPalette();

        $options['tools'] = [
            'artboardDirection' => false,
            'layersList' => false,
            'backgroundSelector' => $this->embroidery_enable_background ? ['type' => 'simple', 'label' => null] : false,
            'embroideryText' => $this->getToolConfigWithEnabledFlag($this->embroidery_text_tool),
            'embroideryIcon' => $this->getToolConfig($this->embroidery_icons_tool),
        ];
        $this->setEmbroideryBackgroundConfig($options);

        $options['button_create_text'] = __('Customize Embroidery');
        $options['button_edit_text'] = __('Edit Embroidery');
        $options['required'] = false;

        $hatAllTabs = [
            [
                "name" => "front",
                "title" => __("Hat Front"),
                "fullTitle" => __("Hat Front"),
                "image" => $this->getSkinUrl('images/quasi-tabs/hat-front.png')
            ],
            [
                "name" => "back",
                "title" => __("Hat Back"),
                "fullTitle" => __("Hat Back"),
                "image" => $this->getSkinUrl('images/quasi-tabs/hat-back.png')
            ],
            [
                "name" => "right",
                "title" => __("Hat Right"),
                "fullTitle" => __("Hat Right"),
                "image" => $this->getSkinUrl('images/quasi-tabs/hat-right.png')
            ],
            [
                "name" => "left",
                "title" => __("Hat Left"),
                "fullTitle" => __("Hat Left"),
                "image" => $this->getSkinUrl('images/quasi-tabs/hat-left.png')
            ]
        ];

        // Set specific options based on Type
        switch ($options['type']) {
            case EmbroideryCanvasType::HAT_FULL:
                $options['tabs'] = $hatAllTabs;
                break;
            case EmbroideryCanvasType::HAT_FRONT_BACK:
                $options['tabs'] = [
                    $hatAllTabs[0],
                    $hatAllTabs[1]
                ];
                break;
            case EmbroideryCanvasType::HAT_RIGHT_LEFT:
                $options['tabs'] = [
                    $hatAllTabs[2],
                    $hatAllTabs[3]
                ];
                break;
            case EmbroideryCanvasType::HAT_RIGHT_LEFT_BACK:
                $options['tabs'] = [
                    $hatAllTabs[2],
                    $hatAllTabs[3],
                    $hatAllTabs[1]
                ];
                break;
        }

        return $options;
    }

    public function isCustomTopToolEnabled(): bool
    {
        return $this->custom_top_enabled && $this->custom_top;
    }

    public function isPatchesToolEnabled(): bool
    {
        return $this->patches_enabled && $this->patches_canvas_type;
    }

    public function isEmbroideryToolEnabled(): bool
    {
        return $this->embroidery_enabled && $this->embroidery_canvas_type;
    }

    public function setPreviewImageAttribute(?string $image)
    {
        if ('data:' == substr($image, 0, 5)) {
            $package = explode(',', $image, 2);

            if (count($package) != 2) {
                throw new \InvalidArgumentException('Malformed preview image.');
            }
            $image = base64_decode($package[1]);

            if (false === $image) {
                throw new \InvalidArgumentException('Unable to save preview.');
            }
            $imageInfo = @getimagesizefromstring($image);

            if (!is_array($imageInfo)) {
                throw new \InvalidArgumentException('Unable to read image');
            }
            $imagePath = 'customproduct/preview/' . uniqid() . image_type_to_extension($imageInfo[2]);
            Storage::put($imagePath, $image);
            $image = $imagePath;
        }
        $this->attributes['preview_image'] = $image;
    }


    protected function getColorByNumberConfig()
    {
        $cbn = $this->color_by_number;

        if (is_array($cbn) && isset($cbn['type'], $cbn['w'], $cbn['h'], $cbn['x'], $cbn['y'])) {
            $config = $this->getToolConfig($cbn);

            if ($config) {
                $config['data']['baseImage']['size'] = ['width' => (int)$cbn['w'], 'height' => (int)$cbn['h']];
                $config['data']['baseImage']['position'] = ['x' => (int)$cbn['x'], 'y' => (int)$cbn['y']];

                return $config;
            }
        }

        return false;
    }

    protected function getToolConfig($value)
    {
        $id = $value['type'] ?? $value;

        if ($id) {
            $quasi = Quasi::find($id);

            if ($quasi instanceof Quasi) {
                $config = $quasi->getToolConfig();
                $config['navigateAfterInit'] = (bool)($value['open'] ?? false);

                return $config;
            }
        }

        return false;
    }

    protected function getChangeImageConfig()
    {
        $img = $this->change_image;

        if (is_array($img) && isset($img['type'], $img['fw'], $img['fh'], $img['fx'], $img['fy'], $img['ix'], $img['iy'], $img['iw'], $img['ih'])) {
            $config = $this->getToolConfig($img);

            if ($config) {
                $config['required'] = true;

                $config['frameSize'] = ['width' => (int)$img['fw'], 'height' => (int)$img['fh']];
                $config['framePosition'] = ['x' => (int)$img['fx'], 'y' => (int)$img['fy']];

                $config['imageSize'] = ['width' => (int)$img['iw'], 'height' => (int)$img['ih']];
                $config['imagePosition'] = ['x' => (int)$img['ix'], 'y' => (int)$img['iy']];

                return $config;
            }
        }

        return false;
    }

    protected function getEditTextConfig()
    {
        $opts = $this->edit_text;

        if (is_array($opts) && isset($opts['type'], $opts['scale'], $opts['x'], $opts['y'])) {
            $config = $this->getToolConfig($opts);

            if ($config) {
                $config['required'] = true;
                $config['params']['scale'] = (float)$opts['scale'];
                $config['params']['offset'] = ['x' => (int)$opts['x'], 'y' => (int)$opts['y']];

                return $config;
            }
        }

        return false;
    }

    protected function getToolConfigWithEnabledFlag($value) {
        return isset($value) && isset($value['enabled']) && (bool)($value['enabled'] ?? false) ?
            ['navigateAfterInit' => (bool)($value['open'] ?? false)] :
            null;
    }

    protected function setCustomBackgroundConfig(array &$options) {
        if ($this->enable_background) {
            $title = '';
            switch ($this->canvas_type) {
                case CanvasType::T_SHIRT:
                case CanvasType::T_SHIRT_BACK:
                case CanvasType::T_SHIRT_FULL:
                case CanvasType::T_SHIRT_FRONT_BACK:
                    $title = 'T-Shirt';
                    break;
                case CanvasType::HOODIE:
                case CanvasType::HOODIE_BACK:
                case CanvasType::HOODIE_FULL:
                case CanvasType::HOODIE_FRONT_BACK:
                    $title = 'Hoodie';
                    break;
                case CanvasType::LONG_SLEEVE:
                case CanvasType::LONG_SLEEVE_BACK:
                case CanvasType::LONG_SLEEVE_FULL:
                case CanvasType::LONG_SLEEVE_FRONT_BACK:
                    $title = 'Long Sleeve';
                    break;
                case CanvasType::PANTS:
                    $title = 'Pants';
                    break;
            }

            $options['tools']['backgroundSelector'] = ['type' => 'custom', 'label' => __($title . ' Color')];
        }
    }

    protected function setPatchesBackgroundConfig(array &$options) {
        if ($this->patches_enable_background) {
            $title = '';
            switch ($this->patches_canvas_type) {
                case PatchesCanvasType::PANTS_FRONT_BACK:
                    $title = 'Pants';
                    break;
                case PatchesCanvasType::CHINOS_FRONT_BACK:
                    $title = 'Chinos';
                    break;
                case PatchesCanvasType::HAT_FRONT:
                    $title = 'Hat';
                    break;
            }

            $options['tools']['backgroundSelector'] = ['type' => 'custom', 'label' => __($title . ' Color')];
        }
    }

    protected function setEmbroideryBackgroundConfig(array &$options) {
        if ($this->embroidery_enable_background) {
            $title = '';
            switch ($this->embroidery_canvas_type) {
                case EmbroideryCanvasType::HAT_FULL:
                case EmbroideryCanvasType::HAT_FRONT_BACK:
                case EmbroideryCanvasType::HAT_RIGHT_LEFT:
                case EmbroideryCanvasType::HAT_RIGHT_LEFT_BACK:
                case EmbroideryCanvasType::HAT_FRONT:
                case EmbroideryCanvasType::HAT_LEFT:
                case EmbroideryCanvasType::HAT_RIGHT:
                    $title = 'Hat';
                    break;
                case EmbroideryCanvasType::WORK_SHIRT:
                    $title = 'Work Shirt';
                    break;
            }

            $options['tools']['backgroundSelector'] = ['type' => 'custom', 'label' => __($title . ' Color')];
        }
    }

    protected function getSkinUrl(string $path)
    {
        return asset($path);
    }

    protected function getFaqContentBaseUrl(string $canvas_type, ?string $subfolder = null) {
        if ($canvas_type && !empty($canvas_type)) {
            return asset("/quasi-faq" . ($subfolder ? '/' . $subfolder : ''));
        }

        return null;
    }

    public function getEmbroideryColorPalette() {
        $colors = $this->embroidery_colors;
        if (is_array($colors) && count($colors) > 0) {
            usort($colors, function ($a, $b) {
                $sortA = empty($a['order']) ? 0: (int)$a['order'];
                $sortB = empty($b['order']) ? 0 : (int)$b['order'];

                return $sortA - $sortB;
            });

            return $colors;
        }

        return [
            [ 'hex' => '#000000', 'name' => 'Black' ],
            [ 'hex' => '#ffffff', 'name' => 'White' ],
            [ 'hex' => '#c2c2c2', 'name' => 'Light Gray' ],
            [ 'hex' => '#555555', 'name' => 'Dark Gray' ],
            [ 'hex' => '#ed1c24', 'name' => 'Red' ],
            [ 'hex' => '#ff8400', 'name' => 'Orange' ],
            [ 'hex' => '#e4b617', 'name' => 'Mustard' ],
            [ 'hex' => '#fff200', 'name' => 'Yellow' ],
            [ 'hex' => '#94e364', 'name' => 'Conifer' ],
            [ 'hex' => '#00a651', 'name' => 'Green' ],
            [ 'hex' => '#1c7c87', 'name' => 'Ocean' ],
            [ 'hex' => '#00aeef', 'name' => 'Blue' ],
            [ 'hex' => '#262646', 'name' => 'Steel Blue' ],
            [ 'hex' => '#2e3192', 'name' => 'Blueberry' ],
            [ 'hex' => '#92278f', 'name' => 'Purple' ],
            [ 'hex' => '#9f80c4', 'name' => 'Lavender' ],
            [ 'hex' => '#ec008c', 'name' => 'Pink' ],
            [ 'hex' => '#e99ac9', 'name' => 'Pink Rose' ]
        ];
    }
}
