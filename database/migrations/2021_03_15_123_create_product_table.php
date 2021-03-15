<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateProductTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('product', function (Blueprint $table) {
            $table->id();
            $table->string('sku', 64);
            $table->unique('sku');
            $table->string('canvas_type', 16);
            $table->string('init_direct', 16);
            $table->string('init_back_color', 7);
            $table->boolean('show_layers_list');
            $table->boolean('enable_background');
            $table->boolean('enable_add_image');
            $table->boolean('enable_add_text');
            $table->string('color_by_number', 255);
            $table->string('image_library', 255);
            $table->string('special_collab', 255);
            $table->string('change_image', 255);
            $table->string('edit_text', 255);
            $table->string('custom_top');
            $table->boolean('custom_add_image');
            $table->boolean('custom_add_text');
            $table->boolean('custom_top_enabled');
            $table->string('preview_image', 255);
            $table->boolean('show_preview_image');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('product', function (Blueprint $table) {
            $table->drop();
        });
    }
}
