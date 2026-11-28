import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// base './' lets the built site work from any path (GitHub Pages project sites, subfolders, a custom domain).
export default defineConfig({ base: './', plugins: [react(), tailwindcss()] });
