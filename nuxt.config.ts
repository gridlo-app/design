import { fileURLToPath } from 'node:url'

const appDir = fileURLToPath(new URL('./app', import.meta.url))

export default defineNuxtConfig({
  modules: ['@nuxt/ui'],

  app: {
    head: {
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }
      ]
    }
  },

  css: [`${appDir}/assets/css/main.css`],

  alias: {
    '#design': appDir
  },

  // Self-hosted at build time: no request to Google Fonts from the app or the site.
  fonts: {
    families: [
      { name: 'Inter', weights: [400, 500, 600] },
      { name: 'Space Grotesk', weights: [500, 600, 700] }
    ]
  },

  // Icons are bundled at build time: no requests to api.iconify.design. Brand icons are picked from data at
  // runtime, so the template scanner cannot see them.
  icon: {
    provider: 'none',
    clientBundle: {
      scan: true,
      icons: ['tabler:brand-github', 'tabler:brand-gitlab', 'tabler:brand-bitbucket']
    }
  }
})
