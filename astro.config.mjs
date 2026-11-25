// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://iadrabbit.github.io',
  // listen on all interfaces so the dev server is reachable from outside the devcontainer
  server: { host: true, port: 4321 },
  vite: {
    plugins: [tailwindcss()],
  },
});
