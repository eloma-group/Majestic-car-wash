import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  build: isSsrBuild ? { copyPublicDir: false } : {},
  // Local dev: run the booking API with `cd api && func start` (Azure Functions Core Tools)
  server: { proxy: { '/api': 'http://localhost:7071' } },
}));
