// @ts-check
import { defineConfig } from 'astro/config';

// Static "local model": every page is pre-built to plain HTML in dist/.
// Set `site` to the live domain once it is connected (used for canonical URLs).
export default defineConfig({
  output: 'static',
  // site: 'https://your-domain.com',  // set when the domain is connected
  build: { format: 'directory' },
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
});
