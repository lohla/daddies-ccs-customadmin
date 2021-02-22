<?php

namespace App;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class Quasi extends Model
{
    const TYPE_CODE = null;

    protected $table = 'quasi';

    public function __construct(array $attributes = [])
    {
        $this->config = [];

        parent::__construct($attributes);
    }

    /**
     * Overriding Eloquent builder to be able to select different subtypes of Quasi
     *
     * @param \Illuminate\Database\Query\Builder $query
     * @return Quasi\Builder
     */
    public function newEloquentBuilder($query)
    {
        return new Quasi\Builder($query);
    }

    /**
     * Returns front-end tool config
     *
     * @return mixed
     */
    public function getToolConfig()
    {
        return false;
    }

    /**
     * Returns path to directory in media where tool resources can be saved
     *
     * @return string
     * @throws \LogicException If tool is not saved
     */
    protected function getMediaPath(): string
    {
        if (!$this->quasi_id) {
            throw new \LogicException('The tool should be saved');
        }

        return 'customproduct/quasi/' . $this->quasi_id;
    }

    /**
     * Create directory in media.
     *
     * If directory is already exists it will clean it up.
     *
     * @param bool $cleanup If false directory won't be cleaned if already exists
     *
     */
    protected function initMediaDirectory(bool $cleanup = true)
    {
        $mediaPath = $this->getMediaPath();

        if ($cleanup) {
            Storage::deleteDirectory($mediaPath);
        }
        Storage::makeDirectory($mediaPath);
    }
}
