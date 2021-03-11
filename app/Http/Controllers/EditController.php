<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @copyright   Copyright (c) 2021 Guidance Solutions (http://www.guidance.com)
 */
namespace App\Http\Controllers;

use App\Quasi;
use Illuminate\Http\Request;

abstract class EditController extends Controller
{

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

    public function __construct(Quasi\Type $type)
    {
        $this->type = $type;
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
//                $this->_getSession()->addError(
//                    Mage::helper('customproduct')->__('This product customization no longer exists.')
            return redirect()->route('grid');
        }

//        Mage::register('current_model', $model);

        return view($this->type->getTemplateByCode($model::TYPE_CODE), ['model' => $model]);
    }

    public function update(Request $request, $id = null)
    {
        if (!$id) {
            $model = $this->createQuasiModel();
        } else {
            $model = Quasi::find($id);
        }
        if (!$model) {
//                    $this->_getSession()->addError(
//                        Mage::helper('customproduct')->__('This product customization no longer exists.')
//                    );
            return redirect()->back();
        }
//        try {
            $this->updateQuasiModel($model, $request);
            $model->save();
//                $this->_getSession()->addSuccess(
//                    Mage::helper('customproduct')->__('The product customization has been saved.')
//                );
            $redirectBack = true;
//        } catch (\Exception $e) {
////                $this->_getSession()->addError(Mage::helper('customproduct')->__('Unable to save the product customization.'));
//            $redirectBack = true;
//        }

        if ($redirectBack) {
            return redirect()->back();
        }

        return redirect()->route('grid');
    }

    protected function createQuasiModel(): Quasi
    {
        $type = $this->type->getClassNameByCode($this->getTypeCode());

        return new $type;
    }
}

