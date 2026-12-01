export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  experimental: {
    viewTransition: true,
  },
  modules: ['@nuxtjs/tailwindcss', '@nuxt/icon', '@nuxt/image'],
  css: ['~/assets/css/main.css'],
  app: {
    // GitHub Pages serves this site from
    // https://YOUR_USERNAME.github.io/pangasinan-heritage/
    // so every asset/link needs this subpath prefix, or it will 404.
    baseURL: '/pangasinan-heritage/',
    head: {
      htmlAttrs: {
        lang: 'en', // fixes: <html> element does not have a [lang] attribute
        'data-type': 'place',
        'data-radius': 'soft',
        'data-motion': '',
      },
      title: 'Pangasinan Heritage Digital Showcase', // fixes: Document doesn't have a <title> element
      titleTemplate: '%s · Pangasinan Heritage Digital Showcase',
      meta: [
        { name: 'description', content: 'A guide to the islands, shrines, festivals, crafts and food of Pangasinan, Philippines.' },
        { name: 'theme-color', content: '#2a1d17' },
        { name: 'page-type', content: 'place' },
        { name: 'site-kind', content: 'other' },
        { name: 'page-kind', content: 'place' },
        { property: 'og:title', content: 'Pangasinan Heritage Digital Showcase' },
        { property: 'og:description', content: 'Islands, shrines, festivals, crafts and food of Pangasinan, Philippines.' },
        { property: 'og:type', content: 'website' },
      ],
      // Fonts are self-hosted (public/fonts, latin subset, SIL OFL): no
      // render-blocking stylesheet from another server. Both files are
      // preloaded so text paints in its own face without a late swap.
      link: [
        { rel: 'preload', href: '/pangasinan-heritage/fonts/fraunces-latin.woff2', as: 'font', type: 'font/woff2', crossorigin: '' },
        { rel: 'preload', href: '/pangasinan-heritage/fonts/figtree-latin.woff2', as: 'font', type: 'font/woff2', crossorigin: '' },
      ],
      style: [
        {
          innerHTML: `
@font-face { font-family: 'Fraunces'; font-style: normal; font-weight: 400 600; font-display: swap; src: url('/pangasinan-heritage/fonts/fraunces-latin.woff2') format('woff2'); unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD; }
@font-face { font-family: 'Figtree'; font-style: normal; font-weight: 400 600; font-display: swap; src: url('/pangasinan-heritage/fonts/figtree-latin.woff2') format('woff2'); unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD; }`,
        },
      ],
    }
  },
  nitro: {
    preset: 'github-pages',
    // One page at a time: parallel prerenders of the same page race on the
    // payload cache file on Windows (EPERM rename). Costs about a second.
    prerender: { concurrency: 1 },
  },
})
