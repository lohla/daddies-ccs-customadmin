<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @copyright   Copyright (c) 2021 Guidance Solutions (http://www.guidance.com)
 */
namespace App\Http\Controllers;

use App\Quasi;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Session;
use Psr\Log\LoggerInterface;

abstract class EditController extends Controller
{
    protected $logger;
    protected $type;
    /**
     * Defines supported quasi type code of controller
     *
     * @return string
     */
    abstract protected function getTypeCode(): string;

    /**
     * @param Quasi $model
     * @param \Illuminate\Http\Request $request
     * @throws \Exception On errors
     */
    abstract protected function updateQuasiModel(Quasi $model, \Illuminate\Http\Request $request);

    protected function initQuasiModel(Quasi $model)
    {}

    public function __construct(Quasi\Type $type, LoggerInterface $logger)
    {
        $this->type = $type;
        $this->logger = $logger;
    }

    public function create()
    {
        $model = $this->createQuasiModel();
        $this->initQuasiModel($model);

        return view($this->type->getTemplateByCode($model::TYPE_CODE), ['model' => $model]);
    }

    public function edit($id)
    {
        $model = Quasi::find($id);

        if (!$model) {
            return redirect()
                ->route('grid')
                ->with('error', 'This product customization no longer exists.');
        }

        return view(
            $this->type->getTemplateByCode($model::TYPE_CODE),
            ['model' => $model, 'config' => $model->getToolConfig()]
        );
    }

    public function update(Request $request)
    {
        if (!$request->id) {
            $model = $this->createQuasiModel();
        } else {
            $model = Quasi::find($request->id);
        }
        if (!$model) {
            return redirect()
                ->back()
                ->with('error', 'This product customization no longer exists.');
        }
        try {
            $this->updateQuasiModel($model, $request);
            $model->save();
        } catch (\Exception $e) {
            $this->logger->error($e);

            return redirect()
                ->back()
                ->with('error', 'Unable to save the product customization.');
        }

        return redirect()
            ->route('grid')
            ->with('success', 'The customization has been successfully saved');
    }

    protected function createQuasiModel(): Quasi
    {
        $type = $this->type->getClassNameByCode($this->getTypeCode());

        return new $type;
    }
}

