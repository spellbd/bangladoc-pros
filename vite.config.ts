
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import basicSsl from '@vitejs/plugin-basic-ssl';
import { resolve } from 'path';
// Fix: Import fileURLToPath to resolve __dirname in an ES module context.
import { fileURLToPath } from 'url';

// Fix: Define __dirname for ES module scope.
const __dirname = resolve(fileURLToPath(import.meta.url), '..');

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    basicSsl()
  ],
  server: {
    https: true,
    port: 3000,
    headers: {
      "Access-Control-Allow-Origin": "*",
    }
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  build: {
    rollupOptions: {
      input: {
        taskpane: resolve(__dirname, 'src/taskpane.html'),
      },
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './tests/setup.ts',
  }
});