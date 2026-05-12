<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('air_qualities', function (Blueprint $table) {
            $table->id();
            $table->foreignId('station_id')->nullable()->constrained()->onDelete('cascade');
            
            // Data kualitas udara utama
            $table->integer('aqi')->nullable(); // Air Quality Index
            $table->string('aqi_category')->nullable(); // Good, Moderate, etc
            $table->string('dominant_pollutant')->nullable(); // pm25, pm10, o3, etc
            
            // Pollutants individual (dalam µg/m³ atau ppb)
            $table->decimal('pm25', 8, 2)->nullable(); // Particulate Matter 2.5
            $table->decimal('pm10', 8, 2)->nullable(); // Particulate Matter 10
            $table->decimal('o3', 8, 2)->nullable(); // Ozone
            $table->decimal('no2', 8, 2)->nullable(); // Nitrogen Dioxide
            $table->decimal('so2', 8, 2)->nullable(); // Sulfur Dioxide
            $table->decimal('co', 8, 2)->nullable(); // Carbon Monoxide
            
            // Data cuaca
            $table->decimal('temperature', 5, 2)->nullable();
            $table->decimal('humidity', 5, 2)->nullable();
            $table->decimal('pressure', 8, 2)->nullable();
            $table->decimal('wind_speed', 6, 2)->nullable();
            
            // Metadata
            $table->timestamp('recorded_at')->nullable(); // Waktu dari API
            $table->json('raw_data')->nullable(); // Store raw API response
            $table->timestamps();
            
            // Indexes
            $table->index('aqi');
            $table->index('recorded_at');
            $table->index(['station_id', 'recorded_at']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('air_qualities');
    }
};
