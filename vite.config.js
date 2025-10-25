// vite.config.js
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'        // This one is updated
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// Vite and Vitest share this config
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },

  // Add Vitest configuration block here
  test: {
    globals: true,         // Allows "test" and "expect" globally
    environment: 'node',   // For service-layer testing
  },
});
