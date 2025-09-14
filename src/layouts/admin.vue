<template>
  <div class="min-h-screen">
    <!-- Admin Header -->
    <header class="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <!-- Logo -->
          <div class="flex items-center">
            <NuxtLink to="/admin" class="flex items-center space-x-2 rtl:space-x-reverse">
              <img src="/logo.png" alt="لوگوی مدیریت نئومسکن" class="h-12 w-auto" />
              <span class="text-xl font-bold text-gray-900 dark:text-white">
                {{ $t('admin.title') }}
              </span>
            </NuxtLink>
          </div>

          <!-- Admin Navigation -->
          <nav class="hidden md:flex items-center space-x-8 rtl:space-x-reverse">
            <NuxtLink 
              v-for="item in adminNavItems" 
              :key="item.to"
              :to="item.to"
              class="text-gray-700 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              :class="{ 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20': $route.path.startsWith(item.to) }"
            >
              {{ $t(item.label) }}
            </NuxtLink>
          </nav>

          <!-- User Menu -->
          <div class="flex items-center space-x-4 rtl:space-x-reverse">
            <UButton
              variant="ghost"
              size="sm"
              @click="logout"
            >
              <template #leading>
                <SvgIcon name="arrow-right-on-rectangle" :size="16" />
              </template>
              {{ $t('auth.logout') }}
            </UButton>
          </div>
        </div>
      </div>
    </header>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <!-- Sidebar -->
        <aside class="lg:col-span-1">
          <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              {{ $t('admin.dashboard') }}
            </h3>
            <nav class="space-y-2">
              <NuxtLink
                v-for="item in adminNavItems"
                :key="item.to"
                :to="item.to"
                class="flex items-center space-x-3 rtl:space-x-reverse px-3 py-2 rounded-md text-sm font-medium transition-colors"
                :class="{
                  'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400': $route.path.startsWith(item.to),
                  'text-gray-700 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400': !$route.path.startsWith(item.to)
                }"
              >
                <SvgIcon :name="item.icon" :size="20" />
                <span>{{ $t(item.label) }}</span>
              </NuxtLink>
            </nav>
          </div>
        </aside>

        <!-- Main Content -->
        <main class="lg:col-span-3">
          <slot />
        </main>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { user } = useAuthStore()

// Admin navigation items
const adminNavItems = [
  { to: '/admin', label: 'admin.dashboard', icon: 'home' },
  { to: '/admin/users', label: 'admin.users', icon: 'users' },
  { to: '/admin/projects', label: 'admin.projects', icon: 'building-office' },
  { to: '/admin/transactions', label: 'admin.transactions', icon: 'credit-card' },
  { to: '/admin/reports', label: 'admin.reports', icon: 'chart-bar' },
  { to: '/admin/settings', label: 'admin.settings', icon: 'cog-6-tooth' }
]

const logout = async () => {
  await useAuthStore().logout()
}
</script>
