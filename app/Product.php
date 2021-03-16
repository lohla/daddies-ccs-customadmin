<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @copyright   Copyright (c) 2021 Guidance Solutions (http://www.guidance.com)
 */
namespace App;

use Illuminate\Database\Eloquent\Model;
use App\Product\CanvasType;
use App\Product\Direction;

class Product extends Model
{
    protected $table = 'product';
    protected $guarded = [];

    protected $casts = [
        'color_by_number' => 'integer',
        'image_library' => 'integer',
        'special_collab' => 'integer',
        'change_image' => 'integer',
        'edit_text' => 'integer',
        'custom_top' => 'integer',
    ];

    public function getToolOptions(): array
    {
        $options = [];
        $options['type'] = $this->getCanvasType();
        $options['direction'] = $this->getInitDirect();
        $options['background'] = $this->getInitBackColor();
        $options['exportWithBackground'] = true;

        $options['preview'] = ($this->getShowPreviewImage() && $this->getPreviewImage())
            ? asset($this->getPreviewImage())
            : false;

        $options['tools'] = [
            'artboardDirection' => true,
            'layersList' => (bool)$this->getShowLayersList(),
            'backgroundSelector' => $this->getEnableBackground() ? ['type' => 'simple', 'label' => null] : false,
            'addImage' => (bool)$this->getEnableAddImage(),
            'addText' => (bool)$this->getEnableAddText(),
            'itemsLibrary' => $this->getToolConfig($this->getImageLibrary()),
            'collabConfig' => $this->getToolConfig($this->getSpecialCollab()),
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
                $options['required'] = true;
                $options['exportWithBackground'] = false;
                $options['direction'] = Direction::VERTICAL;
                $options['tools']['artboardDirection'] = false;

                if ($this->getEnableBackground()) {
                    $options['tools']['backgroundSelector'] = ['type' => 'custom', 'label' => __('T-Shirt Color')];
                }
                break;

            case CanvasType::PANTS:
                $options['required'] = true;
                $options['button_create_text'] = __('Customize Cuff Print');
                $options['button_edit_text'] = __('Edit Cuff Print');
                $options['direction'] = Direction::VERTICAL;
                $options['tools']['artboardDirection'] = false;
                $options['tools']['artistSeries'] = false;

                if ($this->getEnableBackground()) {
                    $options['tools']['backgroundSelector'] = ['type' => 'custom', 'label' => __('Pants Color')];
                }
                $options['tabs'] = [
                    [
                        "name" => "left-front",
                        "group" => "left",
                        "title" => __("Front of leg"),
                        "groupTitle" => __("Left Leg"),
                        "fullTitle" => __("Front of left leg"),
                        "image" => asset('images/customization-tool/cuff-left-back.png'),
                        "preview" => null
                    ],
                    [
                        "name" => "left-back",
                        "group" => "left",
                        "title" => __("Back of leg"),
                        "fullTitle" => __("Back of left leg"),
                        "image" => $this->getSkinUrl('images/customization-tool/cuff-left-back.png'),
                        "preview" => null
                    ],
                    [
                        "name" => "right-front",
                        "group" => "right",
                        "title" => __("Front of leg"),
                        "groupTitle" => __("Right Leg"),
                        "fullTitle" => __("Front of right leg"),
                        "image" => $this->getSkinUrl('images/customization-tool/cuff-right-front.png'),
                        "preview" => null
                    ],
                    [
                        "name" => "right-back",
                        "group" => "right",
                        "title" => __("Back of leg"),
                        "fullTitle" => __("Back of right leg"),
                        "image" => $this->getSkinUrl('images/customization-tool/cuff-right-back.png'),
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
        $options['type'] = 'TOP_GRAPHIC';
        $options['direction'] = Direction::VERTICAL;
        $options['background'] = null;
        $options['exportWithBackground'] = true;

        $options['tools'] = [
            'addImage' => (bool)$this->getCustomAddImage(),
            'addText' => (bool)$this->getCustomAddText(),
            'itemsLibrary' => $this->isCustomTopToolEnabled() ? $this->getToolConfig($this->getCustomTop()) : false,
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
        return $this->getCustomTopEnabled() && $this->getCustomTop();
    }

    protected function getColorByNumberConfig()
    {
        $cbn = $this->getColorByNumber();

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

            if ($quasi) {
                $config = $quasi->getToolConfig();
                $config['navigateAfterInit'] = (bool)($value['open'] ?? false);

                return $config;
            }
        }

        return false;
    }

    protected function getChangeImageConfig()
    {
        $img = $this->getChangeImage();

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
        $opts = $this->getEditText();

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

    protected function getSkinUrl(string $path)
    {
        return asset($path);
    }
}
