import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/hw2-topic-list/',
  plugins: [react()],
});