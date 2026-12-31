import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react({
    include: /\.(js|jsx)$/
  })],
  test: {
    environment: 'jsdom',
    pool: 'threads',
    maxWorkers: 1,
    fileParallelism: false
  },
  esbuild: {
    loader: 'jsx',
    include: /src\/.*\.js$/
  }
});
