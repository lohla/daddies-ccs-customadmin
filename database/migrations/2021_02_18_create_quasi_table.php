<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @copyright   Copyright (c) 2021 Guidance Solutions (http://www.guidance.com)
 */

use Illuminate\Support\Facades\Schema;

class QuasiTable extends \Illuminate\Database\Migrations\Migration
{
    public function up()
    {
        Schema::create('quasi', function (\Illuminate\Database\Schema\Blueprint $table) {
            $table->id('quasi_id');
            $table->string('title', 255);
            $table->string('type', 32);
            $table->text('config');
            $table->timestamps();
            $table->index('title');
            $table->index('type');
            $table->index('created_at');
            $table->index('updated_at');
        });
    }
}
