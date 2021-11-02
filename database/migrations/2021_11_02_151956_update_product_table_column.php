<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use App\Product;

class UpdateProductTableColumn extends Migration
{

    public function up()
    {
        Schema::table('product', function (Blueprint $table) {
            $table->string('canvas_type', 64)->nullable()->change();
        });
    }

    /**
     * Run the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('product', function (Blueprint $table) {
            $table->string('canvas_type', 16)->nullable();
        });
    }
}
