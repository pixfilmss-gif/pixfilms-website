// @ts-check
import { defineConfig } from 'astro/config';

// Static "local model": every page is pre-built to plain HTML in dist/.
// Set `site` to the live domain once it is connected (used for canonical URLs).
export default defineConfig({
  output: 'static',
  site: 'https://pixfilmsbd.com',
  build: { format: 'directory' },
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
});
