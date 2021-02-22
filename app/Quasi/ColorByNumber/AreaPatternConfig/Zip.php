<?php
/**
 * Area & patterns configuration in ZIP format
 *
 * @author      Guidance Magento Team <magento@guidance.com>
 * @category    Daddies
 * @package     CustomProduct
 * @copyright   Copyright (c) 2020 Guidance Solutions (http://www.guidance.com)
 */
class Daddies_CustomProduct_Model_Quasi_ColorByNumber_AreaPatternConfig_Zip
    implements Daddies_CustomProduct_Model_Quasi_ColorByNumber_AreaPatternConfig_Interface
{
    protected $contentDir;
    protected $rootDir; // Directory within $contentDir that contains base image, patterns/ and samples/
    protected $allowedExtensions = ['png', 'svg'];

    /**
     * Unpack zip file of config to created temp dir
     *
     * @param string $fileName
     * @return string Temp dir path
     * @throws Mage_Core_Exception
     * @throws DomainException If unable to create temp dir
     */
    public function __construct(string $fileName)
    {
        $zip = new ZipArchive;

        if (true !== $zip->open($fileName)) {
            throw new Mage_Core_Exception('Unable to unpack configuration file. Please re-pack it and try again.');
        }
        $this->contentDir = sys_get_temp_dir() . '/' . uniqid('DAPC', true);

        if (!mkdir($this->contentDir)) {
            throw new DomainException('Unable to create temporary dir');
        }
        if (!$zip->extractTo($this->contentDir)) {
            throw new Mage_Core_Exception('Unable to unpack configuration file. Please re-pack it and try again.');
        }
        $this->rootDir = $this->findRoot();

        if (!file_exists($this->rootDir . '/patterns')) {
            mkdir($this->rootDir . '/patterns');
        }
        if (!file_exists($this->rootDir . '/samples')) {
            mkdir($this->rootDir . '/samples');
        }
        foreach ($this->getAreas() as $area) {
            $areaPath = $this->rootDir . '/samples/' . pathinfo($area->getFilename(), PATHINFO_FILENAME);

            if (!file_exists($areaPath)) {
                mkdir($areaPath);
            }
        }
    }

    public function __destruct()
    {
        try {
            foreach (new RecursiveIteratorIterator(new RecursiveDirectoryIterator($this->contentDir, RecursiveDirectoryIterator::SKIP_DOTS), RecursiveIteratorIterator::CHILD_FIRST) as $item) {
                /* @var $item SplFileInfo */
                if ($item->isFile()) {
                    unlink($item->getPathname());
                } else if ($item->isDir()) {
                    rmdir($item->getPathname());
                }
            }
            rmdir($this->contentDir);
        } catch (Exception $e) {
            Mage::logException($e);
        }
    }

    public function getBaseImage(): SplFileInfo
    {
        foreach ($this->allowedExtensions as $extension) {
            $file = new SplFileInfo("$this->rootDir/base.$extension");

            if ($file->isReadable()) {
                return $file;
            }
        }
        throw new Mage_Core_Exception('Unable to find base image in the configuration file.');
    }

    public function getAreas(): Iterator
    {
        return new Daddies_CustomProduct_Model_Quasi_ColorByNumber_AreaPatternConfig_Zip_ImageFilter(
            new FilesystemIterator($this->rootDir . '/areas', FilesystemIterator::SKIP_DOTS),
            $this->allowedExtensions
        );
    }

    public function getPatterns(string $areaName = null): Iterator
    {
        try {
            return new Daddies_CustomProduct_Model_Quasi_ColorByNumber_AreaPatternConfig_Zip_ImageFilter(
                new FilesystemIterator(
                    ($this->rootDir . '/' . ((null === $areaName) ? 'patterns' : 'samples/' . $areaName)),
                    FilesystemIterator::SKIP_DOTS
                ),
                $this->allowedExtensions
            );
        } catch (UnexpectedValueException $e) {
            if (null !== $areaName) {
                throw new Mage_Core_Exception("Samples for $areaName have not been found. Please check configuration file.");
            }
            throw $e;
        }
    }

    /**
     * Finds configuration root
     *
     * @return string
     * @throws Mage_Core_Exception
     */
    protected function findRoot(): string
    {
        foreach (new RecursiveIteratorIterator(new RecursiveDirectoryIterator($this->contentDir), RecursiveIteratorIterator::SELF_FIRST) as $item) {
            /* @var $item SplFileInfo */
            foreach ($this->allowedExtensions as $extension) {
                if ($item->getFilename() == "base.$extension") {
                    return $item->getPath();
                }
            }
        }
        throw new Mage_Core_Exception('Unable to find base image in the configuration file.');
    }
}
