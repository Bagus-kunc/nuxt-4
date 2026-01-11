// https://nuxt.com/docs/api/configuration/nuxt-config
import Aura from '@primevue/themes/aura';

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss', '@primevue/nuxt-module'],
  tailwindcss: {
    viewer: true,
    cssPath: '~/assets/css/main.css',
    configPath: 'tailwind.config.js'
  },
  css: ['primeicons/primeicons.css'],
  primevue: {
    options: {
      ripple: true,
      theme: {
        preset: Aura,
      }
    },
    autoImport: true,
    components: {
      include: ['Button'] 
    }
  },
})
