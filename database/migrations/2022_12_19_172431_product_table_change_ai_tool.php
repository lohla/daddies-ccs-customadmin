<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class ProductTableChangeAiTool extends Migration
{

    public function up()
    {
        Schema::table('product', function (Blueprint $table) {
            $table->string('enable_ai_image', 255)->nullable()->change();
            $table->string('custom_ai_image', 255)->nullable()->change();
        });

        // Update 'ai_image', 'custom_ai_image' to JSON-object
        $aiEnabled = '{"enabled":true,"open":false}';
        $results = DB::table('product')->get();
        foreach ($results as $result) {
            DB::table('product')
                ->where('id', $result->id)
                ->update([
                    "enable_ai_image" => $result->enable_ai_image == '1' ? $aiEnabled : null,
                    "custom_ai_image" => $result->custom_ai_image == '1' ? $aiEnabled : null
                ]);
        }

        // Re-name 'ai_image', 'custom_ai_image' columns
        Schema::table('product', function (Blueprint $table) {
            $table->renameColumn('enable_ai_image', 'ai_image');
            $table->renameColumn('custom_ai_image', 'custom_top_ai_image');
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
            $table->boolean('ai_image')->default(false)->change();
            $table->boolean('custom_top_ai_image')->default(false)->change();
            $table->renameColumn('ai_image', 'enable_ai_image');
            $table->renameColumn('custom_top_ai_image', 'custom_ai_image');
        });
    }
}
