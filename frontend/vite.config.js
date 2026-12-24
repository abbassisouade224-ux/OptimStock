import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    dedupe: ['react', 'react-dom'],
  },
  oxc: {
    jsx: {
      runtime: 'automatic',
    },
    lang: 'jsx',
    include: /\.(js|jsx)$/,
    exclude: /node_modules/,
  },
});