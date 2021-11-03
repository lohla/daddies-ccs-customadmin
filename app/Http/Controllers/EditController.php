<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @copyright   Copyright (c) 2021 Guidance Solutions (http://www.guidance.com)
 */
namespace App\Http\Controllers;

use App\Quasi;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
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

        return view(
            $this->type->getTemplateByCode($model::TYPE_CODE),
            ['model' => $model, 'config' => $model->getToolConfig()]
        );
    }

    public function edit($id)
    {
        $model = Quasi::find($id);

        if (!$model) {
            return redirect()
                ->route('quasi')
                ->with('error', 'This product customization no longer exists.');
        }

        return view(
            $this->type->getTemplateByCode($model::TYPE_CODE),
            ['model' => $model, 'config' => $model->getToolConfig()]
        );
    }

    public function update(Request $request)
    {
        $request->flash();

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
        } catch (ValidationException $e) {
            return redirect()
                ->back()
                ->with('error', 'Please enter all required fields.')
                ->withErrors($e->errors());
        } catch (\App\Exceptions\Warning $e) {
            $this->logger->warning($e);

            return ($model->id ? redirect()->route('edit', ['id' => $model->id]) : redirect()->back())
                ->with('warning', $e->getMessage());
        } catch (\Exception $e) {
            $this->logger->error($e);

            return redirect()
                ->back()
                ->with('error', $e->getMessage());
        }

        return ($model->id ? redirect()->route('edit', ['id' => $model->id]) : redirect()->route('quasi'))
                ->with('success', 'The customization has been successfully saved.');
    }

    public function delete(int $id)
    {
        try {
            Quasi::destroy(Quasi::find($id));
        } catch (\Throwable $e) {
            $this->logger->error($e);

            return redirect()
                ->route('quasi')
                ->with('error', $e->getMessage());
        }

        return redirect()
            ->route('quasi')
            ->with('success', 'The tool has been deleted.');
    }

    protected function createQuasiModel(): Quasi
    {
        $type = $this->type->getClassNameByCode($this->getTypeCode());

        return new $type;
    }
}

