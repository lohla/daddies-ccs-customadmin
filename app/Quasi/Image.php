<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @copyright   Copyright (c) 2021 Guidance Solutions (http://www.guidance.com)
 */
namespace App\Quasi;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

class Image extends \App\Quasi
{
    protected function importImage(string $name, $image)
    {
        if ($image instanceof UploadedFile) {
            $imageInfo = @getimagesize($image->getRealPath());
        } else if (is_string($image)) {
            $imageInfo = @getimagesizefromstring($image);
        } else {
            throw new \InvalidArgumentException('Invalid image; should be a string or uploaded file');
        }
        if (!is_array($imageInfo)) {
            throw new \InvalidArgumentException('Unable to read image');
        }
        $this->initMediaDirectory(false);
        $mediaPath = $this->getMediaPath();
        $fileName = $name . image_type_to_extension($imageInfo[2]);

        if (Storage::exists("$mediaPath/$fileName")) {
            Storage::delete("$mediaPath/$fileName");
        }
        if ($image instanceof UploadedFile) {
            $image->storeAs($mediaPath, $fileName);
        } else if (is_string($image)) {
            Storage::put("$mediaPath/$fileName", $image);
        } else {
            throw new \InvalidArgumentException('Invalid image; should be a string or uploaded file');
        }
        $this->setConfig($name, "$mediaPath/$fileName");

        return $this;
    }

    protected function getImageUrl(string $name)
    {
        $path = $this->getImagePath($name);

        return $path ? asset('storage/' . $path) : false;
    }

    protected function getImagePath(string $name)
    {
        return $this->config[$name] ?? false;
    }
}
