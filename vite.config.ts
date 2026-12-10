import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ['lucide-react'],
  },
  server: {
    port: 5173,
    watch: {
      ignored: [
        '**/oracleJdk-27/**',
        '**/backend/**',
        '**/dist/**',
        '**/supabase/**',
        '**/*.class',
      ],
    },
    proxy: {
      '/api/execute': {
        target: 'https://api.jdoodle.com',
        changeOrigin: true,
        rewrite: () => '/v1/execute',
      },
      '/api/groq': {
        target: 'https://api.groq.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/groq/, ''),
      },
    },
  },
});