import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  build: isSsrBuild ? undefined : {
    rollupOptions: {
      input: {
        main: 'index.html',
        en: 'en/index.html',
        ms: 'ms/index.html',
        biowound: 'biowound/index.html',
        biowoundMs: 'ms/biowound/index.html',
        kneeGuide: 'panduan-lutut/index.html',
        booking: 'booking/index.html',
      },
    },
  },
}));
