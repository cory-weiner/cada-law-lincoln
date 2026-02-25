export default defineNuxtConfig({
  future: { compatibilityVersion: 4 },
  compatibilityDate: '2024-12-24',
  modules: ['@nuxtjs/tailwindcss', '@nuxtjs/sitemap', '@nuxtjs/robots', 'nuxt-site-config'],
  site: { url: 'https://cada-law-lincoln.netlify.app', name: 'Cada Jewson & Bryant' },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      title: 'Cada Jewson & Bryant | Lincoln NE Personal Injury & Estate Planning Attorneys',
      meta: [
        { name: 'description', content: 'Cada Jewson & Bryant — Lincoln, Nebraska personal injury lawyers and estate planning attorneys. Over 50 years of combined trial experience. Call (402) 477-2233.' },
      ],
      link: [
        { rel: 'preload', as: 'style', href: 'https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Lato:wght@300;400;600;700&display=swap', onload: "this.onload=null;this.rel='stylesheet'" },
      ],
    },
  },
  nitro: { preset: 'netlify' },
  css: ['~/assets/css/main.css'],
  sitemap: { excludeAppSources: true },
})
