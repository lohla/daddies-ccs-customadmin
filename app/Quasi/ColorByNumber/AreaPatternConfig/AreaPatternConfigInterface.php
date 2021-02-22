<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @copyright   Copyright (c) 2020 Guidance Solutions (http://www.guidance.com)
 */
namespace App\Quasi\ColorByNumber\AreaPatternConfig;

interface AreaPatternConfigInterface
{

    /**
     * Returns base image descriptor
     *
     * @return \SplFileInfo
     */
    public function getBaseImage(): \SplFileInfo;

    /**
     * Returns list of files that defines areas to color
     *
     * @return \SplFileInfo[]
     */
    public function getAreas(): \Iterator;

    /**
     * Returns list of files that defines pattern samples
     *
     * @param string $areaName If it's provided will be returned list of pattern samples for area
     * @return \SplFileInfo[]
     * @throws \InvalidArgumentException If area with such name does not exists
     */
    public function getPatterns(string $areaName = null): \Iterator;
}
