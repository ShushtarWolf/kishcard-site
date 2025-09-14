/// <reference types="@vite-pwa/nuxt" />
// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  srcDir: 'src',
  devtools: { enabled: true },
  compatibilityDate: '2025-09-07',
  modules: [
    '@pinia/nuxt',
    '@vite-pwa/nuxt',
    '@nuxtjs/i18n',
    '@vueuse/nuxt',
    '@nuxt/ui',
    '@nuxt/content',
    '@nuxtjs/color-mode'
  ],
  
  // PWA Configuration
  pwa: {
    registerType: 'autoUpdate',
    devOptions: {
      enabled: false
    },
    workbox: {
      navigateFallback: '/',
      globPatterns: ['**/*.{js,css,html,png,svg,ico}'],
      runtimeCaching: [
        {
          urlPattern: ({ request }) => request.mode === 'navigate',
          handler: 'NetworkFirst',
          options: {
            cacheName: 'pages',
            expiration: { maxEntries: 50, maxAgeSeconds: 604800 }
          }
        },
        {
          urlPattern: /\.(?:js|css)$/,
          handler: 'StaleWhileRevalidate',
          options: { cacheName: 'assets' }
        },
        {
          urlPattern: /\.(?:png|svg|ico|jpg|jpeg|gif|webp)$/,
          handler: 'CacheFirst',
          options: {
            cacheName: 'images',
            expiration: { maxEntries: 100, maxAgeSeconds: 2592000 }
          }
        }
      ]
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
    '@/assets/css/main.css',
    '@/styles/liquid-tokens.css',
    '@/styles/liquid-ui.css',
    '@/styles/glass.css'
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
    prerender: {
      routes: [],
      failOnError: false
    }
  },

  // Pinia Configuration
  pinia: {
    storesDirs: ['./src/store/**']
  },

  // Components Configuration
  components: [
    {
      path: '~/components',
      pathPrefix: false,
    }
  ]
})