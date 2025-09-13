<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
    <!-- Background Pattern -->
    <div class="absolute inset-0 bg-grid-pattern opacity-5"></div>
    
    <!-- Header -->
    <header class="relative z-10">
      <div class="glass-grid py-6">
        <div class="wg-lg">
          <div class="flex items-center justify-between">
          <!-- Logo -->
          <NuxtLink to="/" class="flex items-center space-x-2 rtl:space-x-reverse">
            <img src="/logo.png" alt="NeoMaskan Logo" class="h-10 w-auto" />
            <span class="text-2xl font-bold text-gray-900 dark:text-white">
              {{ $t('app.name') }}
            </span>
          </NuxtLink>

          <!-- Language Toggle -->
          <UButton
            variant="ghost"
            size="sm"
            @click="toggleLanguage"
            class="text-gray-600 dark:text-gray-400"
          >
            <template #leading>
              <SvgIcon name="language" :size="16" />
            </template>
            {{ currentLocale === 'fa' ? 'EN' : 'فا' }}
          </UButton>
          </div>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="relative z-10 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div class="max-w-md w-full">
        <!-- Auth Card -->
        <div class="glass-card-ios p-8">
          <div class="text-center mb-8">
            <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {{ pageTitle }}
            </h1>
            <p class="text-gray-600 dark:text-gray-400">
              {{ pageSubtitle }}
            </p>
          </div>

          <slot />
        </div>

        <!-- Footer -->
        <div class="text-center mt-8 space-y-4">
          <p class="text-sm text-gray-600 dark:text-gray-400">
            {{ $t('app.tagline') }}
          </p>
          <div class="flex justify-center space-x-6 rtl:space-x-reverse text-xs text-gray-500 dark:text-gray-400">
            <NuxtLink to="/privacy" class="hover:text-gray-700 dark:hover:text-gray-300 transition-colors">
              {{ $t('footer.privacyPolicy') }}
            </NuxtLink>
            <NuxtLink to="/terms" class="hover:text-gray-700 dark:hover:text-gray-300 transition-colors">
              {{ $t('footer.termsOfService') }}
            </NuxtLink>
            <NuxtLink to="/help" class="hover:text-gray-700 dark:hover:text-gray-300 transition-colors">
              {{ $t('footer.help') }}
            </NuxtLink>
          </div>
          <p class="text-xs text-gray-500 dark:text-gray-400">
            © {{ new Date().getFullYear() }} {{ $t('app.name') }}. {{ $t('footer.allRightsReserved') }}
          </p>
        </div>
      </div>
    </main>

    <!-- Background Elements -->
    <div class="absolute top-20 left-10 w-20 h-20 bg-blue-200 dark:bg-blue-800 rounded-full opacity-20 animate-pulse"></div>
    <div class="absolute bottom-20 right-10 w-32 h-32 bg-indigo-200 dark:bg-indigo-800 rounded-full opacity-20 animate-pulse delay-1000"></div>
    <div class="absolute top-1/2 left-1/4 w-16 h-16 bg-purple-200 dark:bg-purple-800 rounded-full opacity-20 animate-pulse delay-500"></div>
  </div>
</template>

<script setup lang="ts">
const { $i18n } = useNuxtApp()
const route = useRoute()

// Computed properties
const currentLocale = computed(() => $i18n.locale.value)

const pageTitle = computed(() => {
  if (route.path.includes('/login')) {
    return $i18n.t('auth.login')
  } else if (route.path.includes('/register')) {
    return $i18n.t('auth.register')
  }
  return $i18n.t('app.name')
})

const pageSubtitle = computed(() => {
  if (route.path.includes('/login')) {
    return $i18n.t('auth.welcomeBack')
  } else if (route.path.includes('/register')) {
    return $i18n.t('auth.joinCommunity')
  }
  return $i18n.t('app.description')
})

// Methods
const toggleLanguage = () => {
  const newLocale = currentLocale.value === 'en' ? 'fa' : 'en'
  $i18n.setLocale(newLocale)
  
  // Update document direction
  if (process.client) {
    document.documentElement.dir = newLocale === 'fa' ? 'rtl' : 'ltr'
    document.documentElement.lang = newLocale
  }
}

// Lifecycle
onMounted(() => {
  // Set initial document direction
  if (process.client) {
    document.documentElement.dir = currentLocale.value === 'fa' ? 'rtl' : 'ltr'
    document.documentElement.lang = currentLocale.value
  }
})
</script>

<style scoped>
.bg-grid-pattern {
  background-image: 
    linear-gradient(rgba(0, 0, 0, 0.1) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 0, 0, 0.1) 1px, transparent 1px);
  background-size: 20px 20px;
}

@keyframes pulse {
  0%, 100% {
    opacity: 0.2;
  }
  50% {
    opacity: 0.4;
  }
}

.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

.delay-500 {
  animation-delay: 0.5s;
}

.delay-1000 {
  animation-delay: 1s;
}
</style>
