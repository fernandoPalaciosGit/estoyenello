/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import { defineConfig, runnerImport, type Plugin } from 'vite'

/** Escribe texto real en el HTML: muchos robots no ejecutan JavaScript. */
const entrada = (): Plugin => ({
  name: 'entrada',
  async transformIndexHtml(html, { path }) {
    const { module } = await runnerImport<{ paginas: Record<string, string> }>('./src/prerender.tsx', { configFile: false, logLevel: 'error' })
    return html.replace('<!--entrada-->', () => module.paginas[path])
  },
})

export default defineConfig({
  plugins: [react(), entrada()],
  build: {
    rolldownOptions: { input: ['index.html', 'rueda-de-la-vida.html', 'rueda-de-las-emociones.html'] },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
  },
})
