// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  compatibilityDate: '2025-09-07',
  modules: [
    '@nuxt/ui',
    '@nuxt/content',
    '@vite-pwa/nuxt',
    '@nuxtjs/i18n',
    '@pinia/nuxt',
    '@vueuse/nuxt',
    '@nuxtjs/color-mode'
  ],
  
  // PWA Configuration
  pwa: {
    registerType: 'autoUpdate',
    selfDestroying: true,
    devOptions: {
      enabled: false
    },
    workbox: {
      navigateFallback: '/',
      globPatterns: ['**/*.{js,css,html,png,svg,ico}']
    },
    client: {
      installPrompt: true,
    },
    manifest: {
      name: 'نئومسکن - کارت شهروندی کیش',
      short_name: 'نئومسکن',
      description: 'پلتفرم جامع برای ساکنان و بازدیدکنندگان جزیره کیش',
      theme_color: '#0ea5e9',
      background_color: '#ffffff',
      display: 'standalone',
      orientation: 'portrait',
      scope: '/',
      start_url: '/',
      icons: [
        {
          src: '/icon-192x192.png',
          sizes: '192x192',
          type: 'image/png'
        },
        {
          src: '/icon-512x512.png',
          sizes: '512x512',
          type: 'image/png'
        }
      ]
    }
  },

  // i18n Configuration (single-language: Farsi)
  i18n: {
    // Important: Nuxt i18n resolves langDir relative to the project root.
    // Using 'locales' here ensures the final path is 'i18n/locales/fa.json'.
    langDir: 'locales',
    locales: [{ code: 'fa', name: 'فارسی', file: 'fa.json', dir: 'rtl' }],
    defaultLocale: 'fa',
    strategy: 'no_prefix',
    detectBrowserLanguage: false
  },

  // Color Mode Configuration
  colorMode: {
    preference: 'light',
    fallback: 'light',
    hid: 'nuxt-color-mode-script',
    globalName: '__NUXT_COLOR_MODE__',
    componentName: 'ColorScheme',
    classPrefix: '',
    classSuffix: '',
    storageKey: 'nuxt-color-mode'
  },

  // CSS Configuration
  css: [
    '~/assets/css/main.css', 
    '~/assets/styles/glass.css',
    '~/assets/styles/liquid-tokens.css',
    '~/assets/styles/liquid-ui.css'
  ],

  // App Configuration
  app: {
    head: {
      title: 'کارت کیشوندی',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'پلتفرم جامع برای ساکنان و بازدیدکنندگان جزیره کیش' },
        { name: 'language', content: 'fa' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ],
      htmlAttrs: {
        dir: 'rtl',
        lang: 'fa'
      }
    }
  },

  // Runtime Config
  runtimeConfig: {
    public: {
      appName: 'KishCitizenCard',
      appVersion: '1.0.1'
    }
  },

  // Build Configuration
  nitro: {
    prerender: false
  },

  // Pinia Configuration
  pinia: {
    storesDirs: ['./stores/**']
  },

  // Components Configuration
  components: [
    {
      path: '~/components',
      pathPrefix: false,
    }
  ]
})