<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class ProductTableTopAiTool extends Migration
{

    public function up()
    {
        Schema::table('product', function (Blueprint $table) {
            $table->boolean('custom_ai_image')->default(false)->after('custom_add_text');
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
            $table->removeColumn('custom_ai_image');
        });
    }
}
