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
        if (!$model instanceof ColorByNumber) {
            throw new \InvalidArgumentException('Invalid model type');
        }
        $defaultPalette = base_path('resources/assets/examples/default_palette.csv');
        $model->importPalette(new \SplFileObject($defaultPalette));
    }

    protected function updateQuasiModel(Quasi $model, Request $request)
    {
        if (!$model instanceof ColorByNumber) {
            throw new \InvalidArgumentException('Invalid model type');
        }

        $request->validate([
            'title' => 'required',
            'view' => 'required',
            'areas_file' => $model->id ? '' : 'required'
        ], [
            'title.required' => 'Title is required',
            'view.required' => 'View is required',
            'areas_file.required' => 'Please select "Areas" zip-archive'
        ]);

        $inputs = $request->all();

        if ($inputs) {
            $model->setTitle($inputs['title'])
                ->setView($inputs['view'])
                ->resetColorConfig();

            if (isset($inputs['colors']) && is_array($inputs['colors'])) {
                usort($inputs['colors'], function ($a, $b) {
                    $sortA = empty($a['sort_order']) ? 1000000 : (int)$a['sort_order'];
                    $sortB = empty($b['sort_order']) ? 1000000 : (int)$b['sort_order'];

                    return $sortA - $sortB;
                });
                foreach ($inputs['colors'] as $color) {
                    if (isset($color['title'], $color['code']) && (!isset($color['is_delete']) || !$color['is_delete'])) {
                        $model->addColor($color['title'], $color['code']);
                    }
                }
            }
        }
        $areas = $inputs['areas'] ?? null;

        if (is_array($areas)) {
            foreach ($areas as $name => $area) {
                $model->setAreaTitle($name, $area['title'] ?? '')
                    ->setAreaDefaultColor($name, $area['default_color'] ?? '');
            }
        }
        $paletteCsv = $request->file('palette_file');

        if ($paletteCsv) {
            $model->importPalette(new \SplFileObject($paletteCsv));
        }
        $uploadedConfig = $request->file('areas_file');

        if ($uploadedConfig) {
            $config = new ColorByNumber\AreaPatternConfig\Zip($uploadedConfig->getPathname());
            $model->save();
            $model->importAreaPatternConfig($config);
        }

        if (empty($model->getColors()) && empty($model->getPatterns())) {
            $model->addColor('White', '#ffffff');
            $model->save();
            // throw special type of exception for warning
            throw new \App\Exceptions\Warning('"Color by Number" has been saved. Default system color has been added automatically as this tool does not contain any patterns.');
        }
    }

    public function exampleAction(Request $request)
    {
        switch ($request->input('type')) {
            case 'areas':
                $fileName = 'color_by_number_areas.zip';
                break;

            case 'palette':
                $fileName = 'palette.csv';
                break;

            default:
                throw new \InvalidArgumentException('Invalid example type');
        }

        return response()->download(resource_path('assets/examples/' . $fileName));
    }
}
