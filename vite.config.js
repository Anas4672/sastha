import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const strictProdCspPlugin = () => ({
  name: 'strict-prod-csp',
  apply: 'build',
  transformIndexHtml(html) {
    const cspTag =
      '  <meta http-equiv="Content-Security-Policy" content="default-src \'self\'; script-src \'self\'; style-src \'self\' \'unsafe-inline\'; img-src \'self\' data:; frame-src https://www.google.com https://maps.google.com; connect-src \'self\'; font-src \'self\'; object-src \'none\'; base-uri \'self\'; form-action \'self\' https://wa.me;">\n';
    return html
      .replace(/<!--[\s\S]*?-->\s*/g, '')
      .replace('<meta name="theme-color"', `${cspTag}  <meta name="theme-color"`);
  }
});

export default defineConfig({
  plugins: [react(), strictProdCspPlugin()],
  // Relative base works on GitHub Pages (/sastha/), localhost, and custom domains
  base: './',
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'esbuild'
  }
});
