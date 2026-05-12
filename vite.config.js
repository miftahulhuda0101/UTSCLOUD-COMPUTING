import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import compress from 'vite-plugin-compression';

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.js'],
            refresh: true,
        }),
        compress({
            algorithm: 'gzip',
            ext: '.gz',
            threshold: 10240, // Hanya kompres file > 10KB
            deleteOriginFile: false,
        }),
    ],
    build: {
        minify: 'esbuild', // Minifikasi standar yang cepat
        cssMinify: true,
        rollupOptions: {
            output: {
                manualChunks: {
                    // Code splitting: pisahkan vendor besar
                    vendor: ['axios'],
                }
            }
        }
    },
    server: {
        watch: {
            ignored: ['**/storage/framework/views/**'],
        },
    },
});
