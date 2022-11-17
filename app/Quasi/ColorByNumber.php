<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @copyright   Copyright (c) 2021 Guidance Solutions (http://www.guidance.com)
 */
namespace App\Quasi;

use App\Quasi\ColorByNumber\AreaPatternConfig\AreaPatternConfigInterface;
use Illuminate\Support\Facades\Storage;

class ColorByNumber extends \App\Quasi
{
    const TYPE_CODE = 'cbn';
    const TYPE_NAME = 'Color by Number';
    const COLORS = 'colors';
    const PATTERNS = 'patterns';
    const AREAS = 'areas';
    const BASE = 'base';
    const PATH = 'path';
    const SIZE = 'size';
    const AREA = 'area';
    const TITLE = 'title';
    const DEFAULT_COLOR = 'default_color';
    const VIEW = 'view';
    const VIEW_NUMBER = 'number';
    const VIEW_AREA = 'area';

    public function resetColorConfig()
    {
        $c = $this->config;
        $c[self::COLORS] = [];
        $this->config = $c;

        return $this;
    }

    public function addColor(string $title, string $code, string $before = null)
    {
        $config = $this->config;
        $colors = $config[self::COLORS] ?? [];

        if (null === $before) {
            $colors[$title] = $code;
        } else {
            $newColors = [];

            foreach ($colors as $t => $c) {
                if ($t == $before) {
                    $newColors[$title] = $code;
                }
                $newColors[$t] = $c;
            }
            $colors = $newColors;
        }
        $config[self::COLORS] = $colors;
        $this->config = $config;

        return $this;
    }

    public function removeColor(string $title)
    {
        $config = $this->config;
        unset($config[self::COLORS][$title]);
        $this->config = $config;

        return $this;
    }

    public function getColors(): array
    {
        return $this->config[self::COLORS] ?? [];
    }

    public function getPatterns(): array
    {
        return $this->config[self::PATTERNS] ?? [];
    }

    /**
     * Copies to media area & pattern info and saves it in configuration
     *
     * @param AreaPatternConfigInterface $config Configuration
     */
    public function importAreaPatternConfig(AreaPatternConfigInterface $config)
    {
        $mediaDir = storage_path('app/public');
        $mediaBase = $this->getMediaPath();
        $this->initMediaDirectory(true);
        $cfg = $this->config;
        $cfg[self::PATTERNS] = [];
        $cfg[self::AREAS] = [];
        $patterns =& $cfg[self::PATTERNS];
        $areas =& $cfg[self::AREAS];
        $baseImagePath = "$mediaBase/{$config->getBaseImage()->getFilename()}";

        copy(
            $config->getBaseImage()->getRealPath(),
            "$mediaDir/$baseImagePath"
        );
        $cfg[self::BASE] = [
            self::PATH => $baseImagePath,
        ];
        foreach ($config->getPatterns() as $pattern) {
            $patternName = pathinfo($pattern->getBasename(), PATHINFO_FILENAME);
            $mediaPath = "$mediaBase/patterns/{$pattern->getFilename()}";
            copy($pattern->getRealPath(), "$mediaDir/$mediaPath");
            $patterns[$patternName] = $mediaPath;
        }
        foreach ($config->getAreas() as $area) {
            $areaName = pathinfo($area->getBasename(), PATHINFO_FILENAME);
            $mediaPath = "$mediaBase/areas/{$area->getFilename()}";
            copy($area->getRealPath(), "$mediaDir/$mediaPath");
            $areas[$areaName][self::AREA] = $mediaPath;
            $areas[$areaName][self::PATTERNS] = [];
            $areaSamplesPath  = "$mediaBase/samples/$areaName";
            mkdir("$mediaDir/$areaSamplesPath");

            foreach ($config->getPatterns($areaName) as $sample) {
                $sampleName = pathinfo($sample->getBasename(), PATHINFO_FILENAME);
                $samplePath = "$areaSamplesPath/{$sample->getFilename()}";
                copy($sample->getRealPath(), "$mediaDir/$samplePath");
                $areas[$areaName][self::PATTERNS][$sampleName] = $samplePath;
            }
        }
        $this->config = $cfg;
    }

    public function getToolConfig()
    {
        $colors = $this->getColors();
        $patterns = $this->getPatterns();

        if (empty($colors) && empty($patterns)) {
            return parent::getToolConfig();
        }
        $config = [
            'required' => true,
            'swatches' => [],
            'view' => $this->getView(),
            'data' => [],
        ];
        $i = 1;

        foreach ($colors as $title => $code) {
            $config['swatches'][] = [
                'id' => "c$i",
                'type' => 'color',
                'title' => $title,
                'value' => $code,
            ];
            $i++;
        }
        $i = 1;
        $patternIndex = [];

        foreach ($patterns as $name => $fileName) {
            $config['swatches'][] = [
                'id' => $patternIndex[$name] = "p$i",
                'type' => 'pattern',
                'title' => $name,
                'value' => $this->getMediaUrl($fileName),
            ];
            $i++;
        }
        if (isset($this->config[self::BASE])) {
            $baseImage = $this->config[self::BASE];
            $config['data']['baseImage'] = ['path' => $this->getMediaUrl($baseImage[self::PATH])];
        }

        if (isset($this->config[self::AREAS])) {
            $config['data']['areas'] = [];

            foreach ($this->config[self::AREAS] as $areaName => $areaConfig) {
                $samples = [];

                foreach ($areaConfig[self::PATTERNS] as $sampleName => $samplePath) {
                    if (isset($patternIndex[$sampleName])) {
                        $samples[$patternIndex[$sampleName]] = $this->getMediaUrl($samplePath);
                    }
                }
                $config['data']['areas'][] = [
                    'id' => $areaName,
                    'title' => $areaConfig[self::TITLE] ?? '',
                    'path' => $this->getMediaUrl($areaConfig[self::AREA]),
                    'patterns' => $samples,
                    'defaultFill' => $areaConfig[self::DEFAULT_COLOR] ?? '',
                ];
            }
        }

        return $config;
    }

    public function importPalette(\SplFileObject $paletteCsv)
    {
        $header = $paletteCsv->fgetcsv();

        if ($header != ['title', 'color']) {
            throw new \InvalidArgumentException('Invalid palette');
        }
        $this->resetColorConfig();

        while ($row = $paletteCsv->fgetcsv()) {
            if (count($row) == 2) {
                list ($title, $color) = $row;
                $this->addColor($title, $color);
            }
        }
    }

    public function setView(string $view)
    {
        if (!in_array($view, [self::VIEW_AREA, self::VIEW_NUMBER])) {
            throw new \InvalidArgumentException('Invalid view');
        }
        $this->setConfig(self::VIEW, $view);

        return $this;
    }

    public function getView(): string
    {
        return $this->config[self::VIEW] ?? self::VIEW_NUMBER;
    }

    public function setAreaTitle(string $name, string $title)
    {
        return $this->setAreaField($name, self::TITLE, $title);
    }

    public function setAreaDefaultColor(string $name, string $colorCode)
    {
        return $this->setAreaField($name, self::DEFAULT_COLOR, $colorCode);
    }

    protected function setAreaField(string $name, string $field, string $value)
    {
        if (!isset($this->config[self::AREAS][$name])) {
            throw new \OutOfBoundsException("Area $name is undefined");
        }
        $config = $this->config;
        $config[self::AREAS][$name][$field] = $value;
        $this->config = $config;

        return $this;
    }

    /**
     * Create directory in media to upload areas and patterns
     * If directory is already exists it will clean it up.
     *
     */
    protected function initMediaDirectory(bool $cleanup = true)
    {
        parent::initMediaDirectory($cleanup);

        $directory =  $this->getMediaPath();
        Storage::makeDirectory($directory . '/patterns');
        Storage::makeDirectory($directory . '/areas');
        Storage::makeDirectory($directory . '/samples');
    }

    protected function getMediaUrl(string $path): string
    {
        return url("/storage/$path");
    }
}
