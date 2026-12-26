import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => ({
  base: mode === 'pages' ? '/DSA-Virtual-Lab/' : '/',
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
    open: false,
  },
}));
