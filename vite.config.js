import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

/** Browsers request /favicon.ico by default; serve the tab icon SVG instead. */
function faviconFallback() {
    const svgPath = path.resolve(__dirname, 'public/favicon.svg')

    return {
        name: 'favicon-fallback',
        configureServer(server) {
            server.middlewares.use((req, _res, next) => {
                if (req.url?.split('?')[0] === '/favicon.ico') {
                    req.url = '/favicon.svg'
                }
                next()
            })
        },
        closeBundle() {
            fs.copyFileSync(svgPath, path.resolve(__dirname, 'dist/favicon.ico'))
        },
    }
}

// https://vite.dev/config/
export default defineConfig({
    server: {
        watch: {
            ignored: ['**/public/apk/**'],
        },
        proxy: {
            '/api': {
                target: 'https://sarjagroup.com',
                changeOrigin: true,
                secure: true,
            },
        },
    },
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
        },
    },
    plugins: [
        react(),
        babel({ presets: [reactCompilerPreset()] }),
        tailwindcss(),
        faviconFallback(),
    ],
})
