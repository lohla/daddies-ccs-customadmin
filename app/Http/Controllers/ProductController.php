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
    public function get(LoggerInterface $logger, string $sku)
    {
        try {
            $product = Product::where('sku', $sku)->first();

            if (!$product) {
                return response()->json('Product not found', 404);
            }
            return response()->json($product->getToolConfig());
        } catch (\Throwable $e) {
            $logger->error($e);

            return response()->json('An error occurred', 500);
        }
    }

    public function list()
    {
        return view('product.list', ['products' => Product::all()]);
    }

    public function edit(?int $id = null)
    {
        if (null !== $id) {
            $product = Product::find($id);

            if (!$product) {
                return redirect()
                    ->route('product.list')
                    ->with('error', 'This product no longer exists.');
            }
            return view('product.edit', compact($product));
        }
        return view('product.edit');
    }

    public function update(LoggerInterface $logger, Request $request)
    {
        if ($request->id) {
            $product = Product::find($request->id);

            if (!$product) {
                return redirect()
                    ->back()
                    ->with('error', 'This product no longer exists.');
            }
        }
        try {
            Product::updateOrCreate(
                [
                    'sku' => $request->sku,

                ],
                ['id' => $request->id]
            );
        } catch (\Exception $e) {
            $logger->error($e);

            return redirect()
                ->back()
                ->with('error', $e->getMessage());
        }

        return redirect()
            ->route('product.list')
            ->with('success', 'The product has been successfully saved.');
    }
}
