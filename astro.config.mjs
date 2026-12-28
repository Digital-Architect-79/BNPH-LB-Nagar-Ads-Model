// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { settings } from './src/config/settings.ts';

/** Tracking is part of a build only when scripts/build.mjs asks for it. Previews never have it. */
const tracking = process.env.TRACKING === 'on';

/** Otherwise a style or script file is named after a page or component that uses it. */
const neutralNames = {
  entryFileNames: 'assets/site.[hash].js',
  chunkFileNames: 'assets/site.[hash].js',
  /** @param {{ names: string[] }} asset */
  assetFileNames: ({ names }) => (names[0]?.endsWith('.css') ? 'assets/site.[hash].css' : 'assets/[name].[hash][extname]'),
};

export default defineConfig({
  ...(settings.siteUrl ? { site: settings.siteUrl } : {}),
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'never', assets: 'assets' },
  devToolbar: { enabled: false },
  vite: {
    plugins: [tailwindcss()],
    define: { __TRACKING__: JSON.stringify(tracking) },
    build: {
      // No inline scripts or data: files, so the content security policy can stay strict.
      assetsInlineLimit: 0,
      // Names the style file. The script needs the same setting again, below.
      rolldownOptions: { output: neutralNames },
    },
    environments: { client: { build: { rolldownOptions: { output: neutralNames } } } },
  },
});
