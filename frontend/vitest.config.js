import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react({
    include: /\.(js|jsx)$/
  })],
  test: {
    environment: 'jsdom'
  },
  esbuild: {
    loader: 'jsx',
    include: /src\/.*\.js$/
  }
});
