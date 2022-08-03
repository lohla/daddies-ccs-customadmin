<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class UpdateProductTableWithPatches extends Migration
{

    public function up()
    {
        Schema::table('product', function (Blueprint $table) {
            $table->boolean('patches_enabled')->default(false);
            $table->string('patches_canvas_type', 16)->nullable();
            $table->boolean('patches_enable_background')->default(false);
            $table->boolean('patches_enable_custom_tool')->default(false);
            $table->string('patches_library_tool', 255)->nullable();
            $table->string('patches_embroidery_tool', 255)->nullable();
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
            $table->removeColumn('patches_enabled');
            $table->removeColumn('patches_canvas_type');
            $table->removeColumn('patches_enable_background');
            $table->removeColumn('patches_enable_custom_tool');
            $table->removeColumn('patches_library_tool');
            $table->removeColumn('patches_embroidery_tool');
        });
    }
}
