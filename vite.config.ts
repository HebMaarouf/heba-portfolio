import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' so the build works from any sub-path (e.g. GitHub Pages: /heba-portfolio/).
export default defineConfig({
   base: './',
   plugins: [react()],
});
