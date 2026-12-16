import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const appRoot = path.dirname(fileURLToPath(import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Drop Mermaid from the Excalidraw graph (dynamic import still resolved at build).
      '@excalidraw/mermaid-to-excalidraw': path.resolve(
        appRoot,
        'vite-stubs/mermaid-to-excalidraw.ts'
      ),
    },
  },
  build: {
    minify: 'esbuild',
    // Skip gzip-size pass (extra RAM after transform/minify).
    reportCompressedSize: false,
    rollupOptions: {
      // Fewer parallel file ops → lower peak RSS on small VPS builds.
      maxParallelFileOps: 1,
    },
  },
})
