import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ command }) => {
    const isBuild = command === 'build';

    return {
        base: isBuild ? '/wp-content/themes/a11yengine/dist/' : '/',
        server: {
            port: 3000,
            // TailPress only looks for the dev server on :3000, so fail instead of switching ports.
            strictPort: true,
            cors: true,
            origin: 'http://localhost:3000',
        },
        build: {
            manifest: true,
            outDir: 'dist',
            // WordPress block builds share dist; Vite must not delete their assets.
            emptyOutDir: false,
            rollupOptions: {
                input: [
                    'resources/js/app.js',
                    'resources/css/app.css',
                    'resources/css/editor-style.css',
                    'resources/css/login.css'
                ],
            },
        },
        plugins: [
            tailwindcss(),
            {
                name: 'php-full-reload',
                handleHotUpdate({ file, server }) {
                    if (file.endsWith('.php')) {
                        server.ws.send({ type: 'full-reload' });
                    }
                },
            },
        ],
    }
});
