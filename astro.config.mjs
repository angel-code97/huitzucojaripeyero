// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://huitzucojaripeyero.kodexstudio.com.mx',
  devToolbar: { enabled: false },
  vite: {
    plugins: [tailwindcss()],
  },
});
