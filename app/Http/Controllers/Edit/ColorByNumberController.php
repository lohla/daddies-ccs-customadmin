<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @copyright   Copyright (c) 2021 Guidance Solutions (http://www.guidance.com)
 */
namespace App\Http\Controllers\Edit;

use App\Http\Controllers\EditController;
use App\Quasi;
use App\Quasi\ColorByNumber;
use Illuminate\Http\Request;

class ColorByNumberController extends EditController
{
    protected function getTypeCode(): string
    {
        return ColorByNumber::TYPE_CODE;
    }

    protected function initQuasiModel(Quasi $model)
    {
        if (!$model instanceof Quasi\ColorByNumber) {
            throw new \InvalidArgumentException('Invalid model type');
        }
        $defaultPalette = base_path('resources/examples/default_palette.csv');
        $model->importPalette(new \SplFileObject($defaultPalette));
    }

    protected function updateQuasiModel(Quasi $model, Request $request)
    {
        if (!$model instanceof Quasi\ColorByNumber) {
            throw new \InvalidArgumentException('Invalid model type');
        }
        $option = $requestData['product']['options'][1] ?? null;

        if ($option) {
            $model->setTitle($option['title'] ?? null)
                ->setView($option['view'] ?? Quasi\ColorByNumber::VIEW_NUMBER)
                ->resetColorConfig();

            if (isset($option['values']) && is_array($option['values'])) {
                usort($option['values'], function ($a, $b) {
                    $sortA = empty($a['sort_order']) ? 1000000 : (int)$a['sort_order'];
                    $sortB = empty($b['sort_order']) ? 1000000 : (int)$b['sort_order'];

                    return $sortA - $sortB;
                });
                foreach ($option['values'] as $color) {
                    if (isset($color['title'], $color['color']) && (!isset($color['is_delete']) || !$color['is_delete'])) {
                        $model->addColor($color['title'], $color['color']);
                    }
                }
            }
        }
        $areas = $requestData['areas'] ?? null;

        if (is_array($areas)) {
            foreach ($areas as $name => $area) {
                $model->setAreaTitle($name, $area['title'] ?? '')
                    ->setAreaDefaultColor($name, $area['default_color'] ?? '');
            }
        }
        $paletteCsv = $_FILES['product']['tmp_name']['options'][1]['palette'] ?? null;

        if ($paletteCsv) {
            $model->importPalette(new \SplFileObject($paletteCsv));
        }
        $uploadedConfig = $_FILES['product']['tmp_name']['options'][1]['areas'] ?? null;

        if ($uploadedConfig) {
            $config = new ColorByNumber\AreaPatternConfig\Zip('customproduct/quasi_colorByNumber_areaPatternConfig_zip');
            $model->save();
            $model->importAreaPatternConfig($config);
        }
    }

    public function exampleAction()
    {
        switch ($this->getRequest()->getParam('type')) {
            case 'areas':
                $fileName = 'color_by_number_areas.zip';
                break;

            case 'palette':
                $fileName = 'palette.csv';
                break;

            default:
                throw new InvalidArgumentException('Invalid example type');
        }

        $this->_prepareDownloadResponse(
            $fileName,
            file_get_contents(Mage::getModuleDir('', 'Daddies_CustomProduct') . "/examples/$fileName")
        );
    }
}
