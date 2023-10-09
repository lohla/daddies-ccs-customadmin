<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @copyright   Copyright (c) 2021 Guidance Solutions (http://www.guidance.com)
 */
namespace App\Http\Controllers;

use App\Product;
use App\Quasi;
use Illuminate\Http\Request;
use Psr\Log\LoggerInterface;

class ProductController extends Controller
{
    /**
     * Retrieve JSON-config for customization tool
     * @param LoggerInterface $logger
     * @param string $sku
     * @param Request $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function get(LoggerInterface $logger, string $sku, Request $request)
    {
        try {
            $product = Product::where('sku', $sku)->first();

            if (!$product) {
                return response()->json('Product not found', 404);
            }

            $config = null;
            if ($request->input('topGraphic')) {
                $config = $product->isCustomTopToolEnabled() ? $product->getCustomTopToolOptions() : null;
            } else if ($request->input('patches')) {
                $config = $product->isPatchesToolEnabled() ? $product->getPatchesToolOptions() : null;
            } else if ($request->input('embroidery')) {
                $config = $product->isEmbroideryToolEnabled() ? $product->getEmbroideryToolOptions() : null;
            } else {
                $config = $product->getToolOptions();
            }

            return response()->json($config);
        } catch (\Throwable $e) {
            $logger->error($e);

            return response()->json('An error occurred', 500);
        }
    }


    public function edit(Quasi\Type $type, ?int $id = null)
    {
        $config = [];

        foreach (Quasi::all() as $quasi) {
            if ($type->isProductLevelConfigurable($quasi->type)) {
                $config[$type->getJsNameByCode($quasi->type)][$quasi->id] = $quasi->getToolConfig();
            }
        }
        if (null !== $id) {
            $product = Product::find($id);

            if (!$product) {
                return redirect()
                    ->route('products')
                    ->with('error', 'This product no longer exists.');
            }
            return view('product.edit', ['product' => $product, 'config' => $config]);
        }

        return view('product.edit', ['config' => $config]);
    }

    public function update(LoggerInterface $logger, Request $request)
    {
        try {
            if (!$request->has('export_with_background')) {
                $request['export_with_background'] = false;
            }
            if ($request->has('embroidery_enabled') && $request['embroidery_enabled'] && !$request->has('embroidery_export_with_bg')) {
                $request['embroidery_export_with_bg'] = false;
            }

            if (!$request->id) {
                $product = Product::create($request->all());
            } else {
                $product = Product::find($request->id);

                if (!$product) {
                    return redirect()
                        ->back()
                        ->with('error', 'This product no longer exists.');
                }
                $product->update($request->all());
            }
            $product->save();
        } catch (\Throwable $e) {
            $logger->error($e);

            $message =  ($e->getCode() == 23000)
                ? __('Product with such SKU already exists.')
                : $e->getMessage();

            return redirect()
                ->back()
                ->with('error', $message);
        }

        return redirect()
            ->route('product.edit', ['id' => $product->id])
            ->with('success', 'The product has been successfully saved.');
    }

    public function delete(LoggerInterface $logger, int $id)
    {
        try {
            Product::destroy($id);
        } catch (\Throwable $e) {
            $logger->error($e);

            return redirect()
                ->route('products')
                ->with('error', $e->getMessage());
        }

        return redirect()
            ->route('products')
            ->with('success', 'The product has been deleted.');
    }

    public function getPreviewConfig(LoggerInterface $logger, Request $request)
    {
        try {
            $product = new Product();
            $data = $request->except(['_token','_method']);
            $product->fill($data);

            $config = $request->input('isTopGraphic') ?
                $product->getCustomTopToolOptions() :
                $product->getToolOptions();

            return response()->json($config);
        } catch (\Throwable $e) {
            $logger->error($e);

            return response()->json('An error occurred', 500);
        }
    }
}
