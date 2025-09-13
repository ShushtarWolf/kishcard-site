<template>
  <div class="min-h-screen">
    <!-- Skip Link for Accessibility -->
    <a 
      href="#main-content" 
      class="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-blue-600 text-white px-4 py-2 rounded z-50"
      @click="skipToMain"
    >
      {{ $t('common.skipToMain') }}
    </a>
    
    <!-- Header -->
    <header v-if="isResident" class="w-full bg-white shadow-md flex items-center justify-between px-6 py-3" role="banner" aria-label="Resident navigation" dir="rtl">
      <!-- Logo -->
      <div class="flex items-center space-x-2 rtl:space-x-reverse">
        <NuxtLink to="/" class="flex items-center gap-2">
          <img src="/logo.png" alt="Vira Kish" class="h-8 w-auto">
          <span class="font-bold text-lg text-gray-700">کارت کیشوندی</span>
        </NuxtLink>
      </div>

      <!-- Navigation (Kishvand) -->
      <nav class="hidden md:flex space-x-6 rtl:space-x-reverse text-gray-600">
        <NuxtLink to="/dashboard" class="hover:text-blue-600 flex items-center">
          <Icon name="lucide:home" class="w-4 h-4 ml-2 rtl:mr-2 rtl:ml-0" /> داشبورد
        </NuxtLink>
        <NuxtLink to="/projects" class="hover:text-blue-600 flex items-center">
          <Icon name="lucide:briefcase" class="w-4 h-4 ml-2 rtl:mr-2 rtl:ml-0" /> پروژه‌ها
        </NuxtLink>
        <NuxtLink to="/wallet" class="hover:text-blue-600 flex items-center">
          <Icon name="lucide:wallet" class="w-4 h-4 ml-2 rtl:mr-2 rtl:ml-0" /> کیف پول
        </NuxtLink>
        <NuxtLink to="/services" class="hover:text-blue-600 flex items-center">
          <Icon name="lucide:layout-dashboard" class="w-4 h-4 ml-2 rtl:mr-2 rtl:ml-0" /> خدمات
        </NuxtLink>
        <NuxtLink to="/profile" class="hover:text-blue-600 flex items-center">
          <Icon name="lucide:user" class="w-4 h-4 ml-2 rtl:mr-2 rtl:ml-0" /> پروفایل
        </NuxtLink>
      </nav>

      <!-- Actions -->
      <div class="flex items-center space-x-4 rtl:space-x-reverse">
        <UButton
          variant="ghost"
          size="sm"
          @click="navigateTo('/notifications')"
          class="relative"
          :aria-label="$t('notifications.title') + (unreadNotificationsCount > 0 ? ` (${unreadNotificationsCount} unread)` : '')"
        >
          <Icon name="lucide:bell" class="text-gray-600 w-5 h-5" />
          <span v-if="unreadNotificationsCount > 0" class="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
        </UButton>
        <button class="px-2 py-1 border rounded text-sm">FA | EN</button>
      </div>
    </header>

    <header v-else-if="isTourist" class="w-full bg-white shadow-md flex items-center justify-between px-6 py-3" role="banner" aria-label="Tourist navigation" dir="rtl">
      <!-- Logo -->
      <div class="flex items-center space-x-2 rtl:space-x-reverse">
        <NuxtLink to="/" class="flex items-center gap-2">
          <img src="/logo.png" alt="Vira Kish" class="h-8 w-auto">
          <span class="font-bold text-lg text-gray-700">کارت کیشوندی</span>
        </NuxtLink>
      </div>

      <!-- Navigation (Tourist) -->
      <nav class="hidden md:flex space-x-6 rtl:space-x-reverse text-gray-600">
        <NuxtLink to="/services" class="hover:text-blue-600 flex items-center">
          <Icon name="lucide:layout-dashboard" class="w-4 h-4 ml-2 rtl:mr-2 rtl:ml-0" /> خدمات
        </NuxtLink>
        <NuxtLink to="/coupons" class="hover:text-blue-600 flex items-center">
          <Icon name="lucide:percent" class="w-4 h-4 ml-2 rtl:mr-2 rtl:ml-0" /> تخفیف‌ها
        </NuxtLink>
        <NuxtLink to="/reservations" class="hover:text-blue-600 flex items-center">
          <Icon name="lucide:map-pin" class="w-4 h-4 ml-2 rtl:mr-2 rtl:ml-0" /> جاذبه‌ها
        </NuxtLink>
        <NuxtLink to="/contact" class="hover:text-blue-600 flex items-center">
          <Icon name="lucide:phone" class="w-4 h-4 ml-2 rtl:mr-2 rtl:ml-0" /> تماس
        </NuxtLink>
      </nav>

      <!-- Actions -->
      <div class="flex items-center space-x-4 rtl:space-x-reverse">
        <UButton
          variant="ghost"
          size="sm"
          @click="navigateTo('/notifications')"
          class="relative"
          :aria-label="$t('notifications.title') + (unreadNotificationsCount > 0 ? ` (${unreadNotificationsCount} unread)` : '')"
        >
          <Icon name="lucide:bell" class="text-gray-600 w-5 h-5" />
          <span v-if="unreadNotificationsCount > 0" class="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
        </UButton>
        <button class="px-2 py-1 border rounded text-sm">FA | EN</button>
      </div>
    </header>

    <header v-else class="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200" role="banner" aria-label="Main navigation" dir="rtl">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="h-16 flex items-center justify-between gap-4 flex-nowrap">
          <!-- Left: Logo + Project Name (in RTL visually on the right side) -->
          <div class="flex items-center gap-3 shrink-0">
            <NuxtLink to="/" class="flex items-center gap-x-2">
              <img src="/logo.png" alt="NeoMaskan Logo" class="h-8 w-auto" />
              <span class="text-xl font-bold text-gray-900 dark:text-white">{{ $t('app.name') }}</span>
            </NuxtLink>
            <span class="hidden sm:inline text-sm font-semibold text-sky-700">کارت کیشوندی</span>
          </div>

          <!-- Center: Primary Navigation (kept original hardcoded nav but hidden to preserve content) -->
          <nav class="hidden" role="navigation" aria-label="Primary navigation">
            <ul class="flex items-center gap-6 list-none m-0 p-0">
              <li>
                <NuxtLink to="/" class="py-2 px-3 rounded-md text-sm font-medium text-gray-700 hover:text-blue-600" :aria-current="$route.path === '/' ? 'page' : undefined">خانه</NuxtLink>
              </li>
              <li>
                <NuxtLink to="/services" class="py-2 px-3 rounded-md text-sm font-medium text-gray-700 hover:text-blue-600" :aria-current="$route.path.startsWith('/services') ? 'page' : undefined">خدمات</NuxtLink>
              </li>
              <li>
                <NuxtLink to="/projects" class="py-2 px-3 rounded-md text-sm font-medium text-gray-700 hover:text-blue-600" :aria-current="$route.path.startsWith('/projects') ? 'page' : undefined">پروژه‌ها</NuxtLink>
              </li>
              <li>
                <NuxtLink to="/wallet" class="py-2 px-3 rounded-md text-sm font-medium text-gray-700 hover:text-blue-600" :aria-current="$route.path.startsWith('/wallet') ? 'page' : undefined">کیف پول</NuxtLink>
              </li>
              <li>
                <NuxtLink to="/profile" class="py-2 px-3 rounded-md text-sm font-medium text-gray-700 hover:text-blue-600" :aria-current="$route.path.startsWith('/profile') ? 'page' : undefined">پروفایل</NuxtLink>
              </li>
            </ul>
          </nav>

          <!-- Center: Role-based Navigation (visible center nav with overflow scroll and no scrollbar) -->
          <nav class="flex-1 min-w-0" role="navigation" aria-label="Main navigation">
            <ul class="flex flex-nowrap items-center justify-center gap-4 overflow-x-auto no-scrollbar list-none m-0 p-0">
              <li v-for="item in navigationItems" :key="item.to" class="shrink-0">
                <NuxtLink 
                  :to="item.to"
                  class="text-gray-700 dark:text-gray-300 hover:text-sky-700 hover:bg-slate-50 rounded-md px-2 py-1 text-sm font-medium transition-colors text-right whitespace-nowrap inline-flex items-center gap-2"
                  :class="{ 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20': $route.path.startsWith(item.to) }"
                  :aria-current="$route.path.startsWith(item.to) ? 'page' : undefined"
                >
                  <span class="text-base">{{ getNavEmoji(item.to, $t(item.label)) }}</span>
                  <span class="text-sm font-medium">{{ $t(item.label) }}</span>
                </NuxtLink>
              </li>
            </ul>
          </nav>

          <!-- Right: Utilities (notifications, role, avatar) -->
          <ul class="list-none m-0 p-0 flex items-center gap-6 shrink-0">
            <li>
              <UButton
                variant="ghost"
                size="sm"
                @click="navigateTo('/notifications')"
                class="touch-target-sm py-2 px-4 relative"
                :aria-label="$t('notifications.title') + (unreadNotificationsCount > 0 ? ` (${unreadNotificationsCount} unread)` : '')"
              >
                <Icon name="lucide:bell" class="w-5 h-5 text-gray-500" />
                <UBadge
                  v-if="unreadNotificationsCount > 0"
                  color="error"
                  variant="solid"
                  class="absolute -top-1 -right-1 text-xs"
                >
                  {{ unreadNotificationsCount }}
                </UBadge>
              </UButton>
            </li>
            <li>
              <NuxtLink to="/role" class="text-sm font-medium text-sky-700 hover:text-sky-900">
                انتخاب نقش
              </NuxtLink>
            </li>
            <li class="hidden sm:flex">
              <span class="text-sm font-medium text-gray-600 dark:text-gray-400 px-3 py-1 rounded-md bg-gray-100 dark:bg-gray-800 text-center">
                {{ $t(`auth.${user?.role || 'user'}`) }}
              </span>
            </li>
            <li>
              <UDropdownMenu :items="userMenuItems">
                <UButton
                  variant="ghost"
                  size="sm"
                  class="touch-target-sm py-2 px-4"
                  :aria-label="$t('common.userMenu')"
                >
                  <Icon name="lucide:user-circle" class="w-5 h-5 text-gray-700 dark:text-gray-300" />
                </UButton>
              </UDropdownMenu>
            </li>
          </ul>
        </div>
      </div>
    </header>


    <!-- Main Content -->
    <main id="main-content" role="main" aria-label="Main content" tabindex="-1">
      <slot />
    </main>

    <!-- Footer (shared) -->
    <footer class="bg-slate-900 text-slate-200 mt-16">
      <div class="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        
        <!-- توضیح برند -->
        <div>
          <img src="/logo-virakish.png" alt="ویرا کیش" class="h-10 mb-4">
          <p class="text-sm leading-6">
            کارت کیشوندی، پلتفرم جامع ویرا کیش برای ساکنان و گردشگران جزیره کیش
          </p>
        </div>

        <!-- لینک‌های سریع -->
        <div>
          <h3 class="font-semibold mb-4">لینک‌های سریع</h3>
          <ul class="space-y-2 text-sm">
            <li><NuxtLink to="/" class="hover:text-sky-400">خانه</NuxtLink></li>
            <li><NuxtLink to="/services" class="hover:text-sky-400">خدمات</NuxtLink></li>
            <li><NuxtLink to="/projects" class="hover:text-sky-400">پروژه‌ها</NuxtLink></li>
            <li><NuxtLink to="/contact" class="hover:text-sky-400">تماس با ما</NuxtLink></li>
          </ul>
        </div>

        <!-- دسته‌بندی خدمات -->
        <div>
          <h3 class="font-semibold mb-4">خدمات</h3>
          <ul class="space-y-2 text-sm">
            <li>🏛 خدمات شهری</li>
            <li>⚓ خدمات دریایی</li>
            <li>💳 خدمات مالی و بانکی</li>
            <li>⚖ خدمات قضایی</li>
            <li>🏥 خدمات درمانی</li>
            <li>🍴 کسب‌وکارها</li>
          </ul>
        </div>

        <!-- خبرنامه -->
        <div>
          <h3 class="font-semibold mb-4">خبرنامه</h3>
          <p class="text-sm mb-4">برای دریافت آخرین اخبار عضو شوید</p>
          <form class="flex gap-2">
            <input type="email" placeholder="ایمیل شما" 
              class="flex-1 h-10 rounded-lg px-3 text-slate-900 focus:ring-2 focus:ring-sky-400">
            <button type="submit" class="bg-sky-600 h-10 px-4 rounded-lg font-bold hover:bg-sky-700">
              عضویت
            </button>
          </form>
        </div>
      </div>

      <!-- کپی‌رایت -->
      <div class="border-t border-slate-700 py-4 text-center text-xs text-slate-400">
        © 2025 ویرا کیش — تمامی حقوق محفوظ است.
      </div>
    </footer>


    <!-- PWA Install Prompt -->
    <div v-if="showInstallPrompt" class="pwa-install-prompt">
      <UCard class="glass-card">
        <div class="flex items-center justify-between">
          <div>
            <h3 class="font-semibold">{{ $t('app.name') }}</h3>
            <p class="text-sm text-gray-600 dark:text-gray-400">
              {{ $t('common.installForBetterExperience') }}
            </p>
          </div>
          <div class="flex space-x-2 rtl:space-x-reverse">
            <UButton size="sm" @click="installPWA">{{ $t('common.install') }}</UButton>
            <UButton size="sm" variant="ghost" @click="showInstallPrompt = false">{{ $t('common.later') }}</UButton>
          </div>
        </div>
      </UCard>
    </div>
  </div>
</template>

<script setup lang="ts">
const authStore = useAuthStore()
const { user, isResident, isTourist, isAdmin } = storeToRefs(authStore)
const { $pwa } = useNuxtApp()

// Reactive state
const showInstallPrompt = ref(false)
const { t } = useI18n()

// Newsletter form state
const newsletterEmail = ref('')
const newsletterError = ref('')
const newsletterSuccess = ref('')
const isSubmitting = ref(false)

// Simple notification count for header badge (will be replaced with API call)
const unreadNotificationsCount = computed(() => 0)

// Email validation
const isValidEmail = computed(() => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(newsletterEmail.value)
})

const navigationItems = computed(() => {
  const baseItems = [
    { to: '/dashboard', label: 'navigation.dashboard' }
  ]

  // Role-specific navigation items
  if (isResident) {
    baseItems.push(
      { to: '/projects', label: 'navigation.projects' },
      { to: '/investments', label: 'navigation.investments' },
      { to: '/installments', label: 'navigation.installments' },
      { to: '/wallet', label: 'navigation.wallet' }
    )
  }

  if (isTourist) {
    baseItems.push(
      { to: '/reservations', label: 'navigation.reservations' },
      { to: '/coupons', label: 'navigation.coupons' },
      { to: '/tour/ai-planner', label: 'navigation.aiPlanner' }
    )
  }

  // Common items for all roles
  baseItems.push(
    { to: '/jobs', label: 'navigation.jobs' },
    { to: '/services', label: 'navigation.services' },
    { to: '/home-advisor', label: 'homeAdvisor.nav' }
  )

  if (isAdmin) {
    baseItems.push({ to: '/admin', label: 'navigation.admin' })
  }

  return baseItems
})

const userMenuItems = computed(() => [
  [{
    label: user.value?.firstName || 'Profile',
    icon: 'user',
    onClick: () => navigateTo('/profile')
  }],
  [{
    label: 'Settings',
    icon: 'cog-6-tooth',
    onClick: () => navigateTo('/settings')
  }],
  [{
    label: 'Logout',
    icon: 'arrow-right-on-rectangle',
    onClick: logout
  }]
])

// Methods


const getUserIcon = (role: string): string => {
  const icons: Record<string, string> = {
    resident: 'home',
    tourist: 'camera',
    admin: 'cog-6-tooth'
  }
  return icons[role] || 'user'
}

// Map key nav items to simple emojis (fallback empty for others)
const getNavEmoji = (path: string, labelText: string): string => {
  const mapByPath: Record<string, string> = {
    '/projects': '📁',
    '/investments': '📊',
    '/wallet': '💳',
    '/services': '🛠️',
    '/': '🏠',
    '/dashboard': '🏠'
  }
  if (mapByPath[path]) return mapByPath[path]

  // Also support explicit Persian label checks
  const normalized = (labelText || '').trim()
  if (normalized === 'پروژه‌ها') return '📁'
  if (normalized === 'سرمایه‌گذاری‌ها') return '📊'
  if (normalized === 'کیف پول') return '💳'
  if (normalized === 'خدمات') return '🛠️'
  if (normalized === 'کیشوند') return '🏠'
  return ''
}

const logout = async () => {
  await authStore.logout()
}

const installPWA = async () => {
  if ($pwa?.install) {
    await $pwa.install()
    showInstallPrompt.value = false
  }
}

const skipToMain = (event: Event) => {
  event.preventDefault()
  const mainContent = document.getElementById('main-content')
  if (mainContent) {
    mainContent.focus()
    mainContent.scrollIntoView({ behavior: 'smooth' })
  }
}

// Newsletter form handler
const handleNewsletterSubmit = async () => {
  if (!isValidEmail.value) {
    newsletterError.value = t('footer.invalidEmail')
    return
  }

  isSubmitting.value = true
  newsletterError.value = ''
  newsletterSuccess.value = ''

  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    newsletterSuccess.value = t('footer.subscriptionSuccess')
    newsletterEmail.value = ''
    
    // Clear success message after 3 seconds
    setTimeout(() => {
      newsletterSuccess.value = ''
    }, 3000)
  } catch (error) {
    newsletterError.value = t('footer.subscriptionError')
  } finally {
    isSubmitting.value = false
  }
}

// Lifecycle
onMounted(() => {
  // Check for PWA install prompt
  if ($pwa?.showInstallPrompt) {
    showInstallPrompt.value = true
  }

  // Set initial document direction
  if (process.client) {
    document.documentElement.dir = 'rtl'
    document.documentElement.lang = 'fa'
  }
})

// Utility function
const formatDate = (dateString: string) => {
  return new Intl.DateTimeFormat('fa-IR', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date(dateString))
}
</script>