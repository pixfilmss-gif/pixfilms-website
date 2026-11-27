// @ts-check
import { defineConfig } from 'astro/config';

// Static "local model": every page is pre-built to plain HTML in dist/.
// Clean URLs without a trailing slash; .htaccess maps /works to /works/index.html.
export default defineConfig({
  output: 'static',
  site: 'https://pixfilmsbd.com',
  build: { format: 'directory' },
  trailingSlash: 'never',
  devToolbar: { enabled: false },
});
