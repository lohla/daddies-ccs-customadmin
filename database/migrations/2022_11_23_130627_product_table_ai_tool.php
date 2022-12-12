<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class ProductTableAiTool extends Migration
{

    public function up()
    {
        Schema::table('product', function (Blueprint $table) {
            $table->boolean('enable_ai_image')->default(false)->after('edit_text');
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
            $table->removeColumn('enable_ai_image');
        });
    }
}
