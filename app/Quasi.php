<?php

namespace App;

use App\Quasi\Type;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class Quasi extends Model
{
    const TYPE_CODE = null;
    const TYPE_NAME = null;

    protected $table = 'quasi';
    protected $typeModel;
    protected $guarded = [];

    protected $casts = [
        'config' => 'array',
    ];

    public function __construct(array $attributes = [])
    {
        $this->typeModel = new Type;
        $this->config = [];
        $this->type = $this::TYPE_CODE;

        if (isset($attributes['config'])) {
            $attributes['config'] = json_decode($attributes['config'], true) ?: [];
        }

        parent::__construct($attributes);
    }

    /**
     * Returns human readable tool name
     *
     * @return mixed
     */
    public function getToolName()
    {
        return $this::TYPE_NAME;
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

    public static function destroy($ids)
    {
        if ($ids instanceof self) {
            Storage::deleteDirectory($ids->getMediaPath());
            $ids = $ids->id;
        }

        return parent::destroy($ids);
    }

    /**
     * Returns path to directory in media where tool resources can be saved
     *
     * @return string
     * @throws \LogicException If tool is not saved
     */
    protected function getMediaPath(): string
    {
        if (!$this->id) {
            throw new \LogicException('The tool should be saved');
        }

        return 'customproduct/quasi/' . $this->id;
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

    /**
     * Create a new model instance that is existing.
     *
     * @param  array  $attributes
     * @param  string|null  $connection
     * @return static
     */
    public function newFromBuilder($attributes = [], $connection = null)
    {
        try {
            if (!isset($attributes->type)) {
                throw new \InvalidArgumentException('Create base model');
            }
            $class = $this->typeModel->getClassNameByCode($attributes->type);
            $model = new $class((array)$attributes);
            $model->exists = true;
            $model->setConnection($this->getConnectionName());
            $model->setTable($this->getTable());
            $model->mergeCasts($this->casts);
        } catch (\InvalidArgumentException $e) {
            $model = $this->newInstance([], true);
        }
        $model->setRawAttributes((array) $attributes, true);
        $model->setConnection($connection ?: $this->getConnectionName());
        $model->fireModelEvent('retrieved', false);

        return $model;
    }

    public function setTitle(string $title)
    {
        $this->title = $title;

        return $this;
    }

    public function setConfig(string $key, $value)
    {
        $config = $this->config;
        $config[$key] = $value;
        $this->config = $config;
    }
}
