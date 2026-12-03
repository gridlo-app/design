export default defineNuxtConfig({
  extends: ['..'],

  modules: ['@nuxt/eslint'],

  devtools: { enabled: true },

  compatibilityDate: '2026-06-30',

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  }
})
