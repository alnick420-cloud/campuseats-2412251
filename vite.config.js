import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    conditions: ['browser'],  // Force browser build
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/setupTests.js'],
    server: {
      deps: {
        inline: ['firebase'],  // Let Vitest process firebase package
    },
  },
}
})
