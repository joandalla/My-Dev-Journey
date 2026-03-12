import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.js'],
    css: true,
    pool: 'forks',
    poolOptions: {
      forks: {
        singleFork: false,  // oder true, je nach Bedarf
      },
    },
    // 👇 EXPERIMENTELLES FELD HINZUFÜGEN
    experimental: {
      importDurations: {
        limit: 10,
        print: false,       // oder true, wenn du Ausgaben sehen willst
      },
    },
  },
});