import { defineConfig } from 'astro/config'
import AstroPureIntegration from 'astro-pure'
import config from './src/site.config'

// Astro Theme Pure, adapted for the root of a GitHub Pages user site.
export default defineConfig({
  site: 'https://s1mon-chen.github.io',
  output: 'static',
  trailingSlash: 'always',
  prefetch: { defaultStrategy: 'hover' },
  devToolbar: { enabled: false },
  // Pure's client utilities import virtual:config, resolved by the integration at runtime.
  vite: { optimizeDeps: { exclude: ['astro-pure'] } },
  integrations: [AstroPureIntegration(config)]
})
