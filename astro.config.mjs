import { defineConfig } from 'astro/config'

export default defineConfig({
  // Custom domain – this is the only URL the site should be reachable at
  site: 'https://vivianklein.de',
  // No base path – assets are served from the domain root
  base: '/',
})
