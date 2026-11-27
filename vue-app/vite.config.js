import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import { buildAllStaticPaths } from './src/paths'
import { translationChunks, dataChunk } from './scripts/translation-chunks.mjs'

function buildStaticPaths() {
  return buildAllStaticPaths()
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  // Local Vite has no /api/inquiry handler. Reuse the production relay,
  // where the WeCom webhook key remains in Nginx, never in browser code.
  const inquiryProxy = {
    '/api/inquiry': {
      target: env.INQUIRY_PROXY_TARGET || 'https://centurymanufacture.com',
      changeOrigin: true,
      timeout: 20000,
      proxyTimeout: 20000,
    },
  }

  return {
  plugins: [vue(), translationChunks()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: dataChunk,
      },
    },
  },
  server: {
    proxy: inquiryProxy,
    host: '0.0.0.0',
    port: 5173,
    watch: {
      // Agent/team state files, browser profiles and editor temp dirs are
      // written with transient locks on Windows; watching them crashes Vite
      // with EBUSY. Polling avoids fs.watch locks entirely.
      usePolling: true,
      interval: 300,
      ignored: [
        '**/.git/**',
        '**/node_modules/**',
        '**/team/**',
        '**/*.tmpdir/**',
        '**/*.tmp',
        '**/.*/**',
        '**/chrome-prof/**',
      ],
    },
  },
  preview: {
    proxy: inquiryProxy,
  },
  ssgOptions: {
    dirStyle: 'nested',
    // The i18n store is module-level, so pages must render one at a time;
    // parallel renders would leak the active locale between routes.
    concurrency: 1,
    includedRoutes: (paths) => {
      const statics = paths.filter(p => !p.includes(':'))
      const set = new Set(statics)
      for (const p of buildStaticPaths()) set.add(p)
      return [...set]
    },
  },
  }
})
