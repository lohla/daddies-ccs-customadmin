<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @copyright   Copyright (c) 2021 Guidance Solutions (http://www.guidance.com)
 */
namespace App;

use Illuminate\Database\Eloquent\Model;
use App\Product\CanvasType;
use App\Product\Direction;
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
        'custom_top' => 'array',
    ];

    public function getToolOptions(): array
    {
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
                        "title" => __("T-Shirt Front"),
                        "preview" => null
                    ],
                    [
                        "name" => "back",
                        "title" => __("T-Shirt Back"),
                        "preview" => null
                    ],
                    [
                        "name" => "right-sleeve",
                        "title" => __("Right Sleeve"),
                        "preview" => null
                    ],
                    [
                        "name" => "left-sleeve",
                        "title" => __("Left Sleeve"),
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
                        "title" => __("T-Shirt Front"),
                        "preview" => null
                    ],
                    [
                        "name" => "back",
                        "title" => __("T-Shirt Back"),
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
                        "title" => __("Hoodie Front"),
                        "preview" => null
                    ],
                    [
                        "name" => "back",
                        "title" => __("Hoodie Back"),
                        "preview" => null
                    ],
                    [
                        "name" => "right-sleeve",
                        "title" => __("Right Sleeve"),
                        "preview" => null
                    ],
                    [
                        "name" => "left-sleeve",
                        "title" => __("Left Sleeve"),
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
                        "title" => __("Hoodie Front"),
                        "preview" => null
                    ],
                    [
                        "name" => "back",
                        "title" => __("Hoodie Back"),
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
                        "title" => __("Long Sleeve Front"),
                        "preview" => null
                    ],
                    [
                        "name" => "back",
                        "title" => __("Long Sleeve Back"),
                        "preview" => null
                    ],
                    [
                        "name" => "right-sleeve",
                        "title" => __("Right Sleeve"),
                        "preview" => null
                    ],
                    [
                        "name" => "left-sleeve",
                        "title" => __("Left Sleeve"),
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
                        "title" => __("Long Sleeve Front"),
                        "preview" => null
                    ],
                    [
                        "name" => "back",
                        "title" => __("Long Sleeve Back"),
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
                        "title" => __("Front of left leg"),
                        "preview" => null
                    ],
                    [
                        "name" => "left-back",
                        "title" => __("Back of left leg"),
                        "preview" => null
                    ],
                    [
                        "name" => "right-front",
                        "title" => __("Front of right leg"),
                        "preview" => null
                    ],
                    [
                        "name" => "right-back",
                        "title" => __("Back of right leg"),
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
        ];

        return $options;
    }

    public function isCustomTopToolEnabled(): bool
    {
        return $this->custom_top_enabled && $this->custom_top;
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

    protected function getSkinUrl(string $path)
    {
        return asset($path);
    }

    protected function getFaqContentBaseUrl(string $canvas_type) {
        if ($canvas_type && !empty($canvas_type)) {
            return asset("/quasi-faq");
        }

        return null;
    }
}
