#!/bin/bash

# EcoMap - Quick Start Script
# Script untuk setup dan menjalankan EcoMap di Linux Mint

echo "=================================================="
echo "   EcoMap - Quick Start Setup"
echo "   Sistem Informasi Geografis Monitoring Udara"
echo "=================================================="
echo ""

# Check if we're in the right directory
if [ ! -f "artisan" ]; then
    echo "❌ Error: artisan file not found. Please run this script from the ecomap root directory."
    exit 1
fi

# Menu
echo "Pilih opsi:"
echo "1. Setup awal (composer install, npm install, migration)"
echo "2. Jalankan development server (Laravel + Vite)"
echo "3. Hanya jalankan Laravel server"
echo "4. Hanya jalankan Vite (asset bundling)"
echo "5. Database reset"
echo "6. Buat Model & Migration baru"
echo ""
read -p "Masukkan pilihan (1-6): " choice

case $choice in
    1)
        echo ""
        echo "📦 Installing PHP dependencies..."
        composer install
        
        echo ""
        echo "📦 Installing Node dependencies..."
        npm install
        
        echo ""
        echo "🔑 Generating application key..."
        php artisan key:generate
        
        echo ""
        echo "🗄️ Running migrations..."
        php artisan migrate
        
        echo ""
        echo "✅ Setup selesai! Jalankan script ini lagi dan pilih opsi 2."
        ;;
    2)
        echo ""
        echo "🚀 Starting EcoMap Development Server..."
        echo "Laravel: http://localhost:8000"
        echo "Tekan Ctrl+C untuk stop"
        echo ""
        npm run watch
        ;;
    3)
        echo ""
        echo "🚀 Starting Laravel Server..."
        echo "URL: http://localhost:8000"
        echo "Tekan Ctrl+C untuk stop"
        echo ""
        php artisan serve
        ;;
    4)
        echo ""
        echo "🚀 Starting Vite Asset Bundler..."
        echo "Tekan Ctrl+C untuk stop"
        echo ""
        npm run dev
        ;;
    5)
        echo ""
        read -p "⚠️ Ini akan menghapus database! Lanjutkan? (y/n): " confirm
        if [ "$confirm" = "y" ]; then
            rm -f database/database.sqlite
            php artisan migrate
            echo "✅ Database reset selesai"
        fi
        ;;
    6)
        echo ""
        read -p "Masukkan nama Model (e.g., AlertRule): " model_name
        php artisan make:model "$model_name" -m
        echo "✅ Model '$model_name' berhasil dibuat di app/Models/"
        echo "✅ Migration dibuat di database/migrations/"
        ;;
    *)
        echo "❌ Pilihan tidak valid"
        exit 1
        ;;
esac
