<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::table("orders", function (Blueprint $table) {
            $table->string("design_image_url", 500)->nullable()->after("design_type");
            $table->string("payment_method", 50)->nullable()->after("amount");
            $table->string("consumer_name", 255)->nullable()->after("customer_name");
        });
    }
    public function down(): void {
        Schema::table("orders", function (Blueprint $table) {
            $table->dropColumn(["design_image_url","payment_method","consumer_name"]);
        });
    }
};
