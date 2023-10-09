<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class UpdateProductTableWithEmbroidery extends Migration
{
    /**
     * Run the migration.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('product', function (Blueprint $table) {
            $table->boolean('embroidery_enabled')->default(false);
            $table->string('embroidery_canvas_type', 64)->nullable();
            $table->boolean('embroidery_export_with_bg')->default(false);
            $table->boolean('embroidery_enable_background')->default(false);
            $table->string('embroidery_text_tool', 255)->nullable();
            $table->string('embroidery_icons_tool', 255)->nullable();
        });
    }

    /**
     * Revert the migration.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('product', function (Blueprint $table) {
            $table->removeColumn('embroidery_enabled');
            $table->removeColumn('embroidery_canvas_type');
            $table->removeColumn('embroidery_export_with_bg');
            $table->removeColumn('embroidery_enable_background');
            $table->removeColumn('embroidery_text_tool');
            $table->removeColumn('embroidery_icons_tool');
        });
    }
}
