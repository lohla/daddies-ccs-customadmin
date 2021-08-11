<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use App\Product;

class UpdateProductTable extends Migration
{

    public function up()
    {
        Schema::table('product', function (Blueprint $table) {
            $table->boolean('export_with_background')->default(false)->after("enable_background");
        });

        // Set 'export_with_background' = TRUE for all products except T-SHIRT
        $results = DB::table('product')->where('canvas_type', '!=', Product\CanvasType::T_SHIRT)->get();
        foreach ($results as $result) {
            DB::table('product')
                ->where('id', $result->id)
                ->update([
                    "export_with_background" => 1
                ]);
        }
    }

    /**
     * Run the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('product', function (Blueprint $table) {
            $table->removeColumn('export_with_background');
        });
    }
}
