<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class RecreateProductTable extends Migration
{

    public function up()
    {
        Schema::table('product', function (Blueprint $table) {
            $table->drop();
        });
        Schema::create('product', function (Blueprint $table) {
            $table->id();
            $table->string('sku', 64);
            $table->unique('sku');
            $table->string('canvas_type', 16)->nullable();
            $table->string('init_direct', 16)->nullable();
            $table->string('init_back_color', 7)->nullable();
            $table->boolean('show_layers_list')->nullable();
            $table->boolean('enable_background')->default(false);
            $table->boolean('enable_add_image')->default(false);
            $table->boolean('enable_add_text')->default(false);
            $table->string('color_by_number', 255)->nullable();
            $table->string('image_library', 255)->nullable();
            $table->string('special_collab', 255)->nullable();
            $table->string('change_image', 255)->nullable();
            $table->string('edit_text', 255)->nullable();
            $table->string('custom_top', 255)->nullable();
            $table->boolean('custom_add_image')->default(false);
            $table->boolean('custom_add_text')->default(false);
            $table->boolean('custom_top_enabled')->default(false);
            $table->string('preview_image', 255)->nullable();
            $table->boolean('show_preview_image')->default(false);
            $table->timestamps();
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
            $table->drop();
        });
        Schema::create('product', function (Blueprint $table) {
            $table->id();
            $table->string('sku', 64);
            $table->unique('sku');
            $table->string('canvas_type', 16)->nullable();
            $table->string('init_direct', 16)->nullable();
            $table->string('init_back_color', 7)->nullable();
            $table->boolean('show_layers_list')->nullable();
            $table->boolean('enable_background')->default(false);
            $table->boolean('enable_add_image')->default(false);
            $table->boolean('enable_add_text')->default(false);
            $table->unsignedBigInteger('color_by_number')->nullable();
            $table->unsignedBigInteger('image_library')->nullable();
            $table->unsignedBigInteger('special_collab')->nullable();
            $table->unsignedBigInteger('change_image')->nullable();
            $table->unsignedBigInteger('edit_text')->nullable();
            $table->unsignedBigInteger('custom_top')->nullable();
            $table->boolean('custom_add_image')->default(false);
            $table->boolean('custom_add_text')->default(false);
            $table->boolean('custom_top_enabled')->default(false);
            $table->string('preview_image', 255)->nullable();
            $table->boolean('show_preview_image')->default(false);
            $table->timestamps();
            $table->foreign('color_by_number')->references('id')->on('quasi')->nullOnDelete();
            $table->foreign('image_library')->references('id')->on('quasi')->nullOnDelete();
            $table->foreign('special_collab')->references('id')->on('quasi')->nullOnDelete();
            $table->foreign('change_image')->references('id')->on('quasi')->nullOnDelete();
            $table->foreign('edit_text')->references('id')->on('quasi')->nullOnDelete();
            $table->foreign('custom_top')->references('id')->on('quasi')->nullOnDelete();
        });
    }
}
