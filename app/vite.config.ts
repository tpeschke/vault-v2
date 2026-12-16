import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Express listen port from gitignored server-config (`server` export). Override with VAULT_API_ORIGIN.
const apiOrigin = process.env.VAULT_API_ORIGIN ?? 'http://127.0.0.1:3000'

function rewriteApiPath(path: string) {
    // Mounted as /api/s and /api/c on the Express app — keep the prefix.
    if (path.startsWith('/api/s') || path.startsWith('/api/c')) {
        return path
    }
    // App.tsx: accessURL + '/isLoggedIn' → /user/isLoggedIn
    if (path.startsWith('/api/auth/access')) {
        return path.replace(/^\/api\/auth\/access/, '/user')
    }
    // /api/home → /home, /api/v2/... → /v2/..., /api/auth/login → /auth/login, etc.
    return path.replace(/^\/api/, '')
}

// https://vite.dev/config/
export default defineConfig({
    plugins: [react()],
    build: {
        minify: true,
    },
    server: {
        proxy: {
            '/api': {
                target: apiOrigin,
                changeOrigin: true,
                rewrite: rewriteApiPath,
            },
        },
    },
})
