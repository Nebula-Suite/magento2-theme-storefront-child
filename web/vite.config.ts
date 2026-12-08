import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'node:path';
import { cssAsciiEscape } from './css-ascii-escape.mjs';

export default defineConfig({
    plugins: [tailwindcss(), cssAsciiEscape()],
    server: {
        host: 'localhost',
        port: 5174,
        strictPort: true,
        cors: true,
        origin: 'http://localhost:5174',
    },
    build: {
        outDir: 'dist',
        emptyOutDir: true,
        manifest: true,
        modulePreload: false,
        cssMinify: true,
        rollupOptions: {
            input: {
                'nft-core': resolve(__dirname, 'ts/core.ts'),
            },
            output: {
                entryFileNames: '[name].[hash].js',
                chunkFileNames: 'chunks/[name].[hash].js',
                assetFileNames: '[name].[hash][extname]',
            },
        },
    },
});
