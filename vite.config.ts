import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// BASE is the path the site is served from. For a GitHub Pages project site
// (https://<user>.github.io/<repo>/) it is "/<repo>/"; for a user site it is "/".
export default defineConfig({
  base: process.env.BASE ?? '/',
  plugins: [react()],
});
