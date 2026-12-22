import pages from './content/pages.json'
export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/site.css'],
  app: { baseURL: process.env.NUXT_APP_BASE_URL || '/', head: { htmlAttrs: { lang: 'zh-TW' }, meta: [{ name: 'robots', content: 'noindex,nofollow' }], title: '中華民國創業投資商業同業公會' } },
  nitro: { prerender: { routes: [...pages.map(page => page.path)], crawlLinks: false } },
  experimental: { payloadExtraction: false },
  devtools: { enabled: false }
})
