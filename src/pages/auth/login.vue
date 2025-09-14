<template>
  <div>
    <!-- Role Selection -->
    <div v-if="!selectedRole" class="space-y-6">
      <div class="text-center mb-8">
        <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          {{ $t('auth.selectRole') }}
        </h2>
        <p class="text-gray-600 dark:text-gray-400">
          {{ $t('auth.selectRoleDescription') }}
        </p>
      </div>

      <div class="grid grid-cols-1 gap-4">
        <!-- Kish Resident -->
        <UCard 
          class="glass-card cursor-pointer hover:shadow-lg transition-shadow"
          :class="{ 'ring-2 ring-blue-500': selectedRole === 'resident' }"
          @click="selectRole('resident')"
        >
          <div class="flex items-center space-x-4 rtl:space-x-reverse">
            <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
              <SvgIcon name="home" :size="24" class="text-blue-600 dark:text-blue-400" />
            </div>
            <div class="flex-1">
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white">
                {{ $t('auth.resident') }}
              </h3>
              <p class="text-sm text-gray-600 dark:text-gray-400">
                {{ $t('auth.residentDescription') }}
              </p>
            </div>
            <SvgIcon name="chevron-right" :size="20" class="text-gray-400" />
          </div>
        </UCard>

        <!-- Tourist -->
        <UCard 
          class="glass-card cursor-pointer hover:shadow-lg transition-shadow"
          :class="{ 'ring-2 ring-green-500': selectedRole === 'tourist' }"
          @click="selectRole('tourist')"
        >
          <div class="flex items-center space-x-4 rtl:space-x-reverse">
            <div class="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
              <SvgIcon name="camera" :size="24" class="text-green-600 dark:text-green-400" />
            </div>
            <div class="flex-1">
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white">
                {{ $t('auth.tourist') }}
              </h3>
              <p class="text-sm text-gray-600 dark:text-gray-400">
                {{ $t('auth.touristDescription') }}
              </p>
            </div>
            <SvgIcon name="chevron-right" :size="20" class="text-gray-400" />
          </div>
        </UCard>

        <!-- Admin -->
        <UCard 
          class="glass-card cursor-pointer hover:shadow-lg transition-shadow"
          :class="{ 'ring-2 ring-red-500': selectedRole === 'admin' }"
          @click="selectRole('admin')"
        >
          <div class="flex items-center space-x-4 rtl:space-x-reverse">
            <div class="w-12 h-12 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center">
              <SvgIcon name="cog-6-tooth" :size="24" class="text-red-600 dark:text-red-400" />
            </div>
            <div class="flex-1">
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white">
                {{ $t('auth.admin') }}
              </h3>
              <p class="text-sm text-gray-600 dark:text-gray-400">
                مدیریت پروژه‌ها، کاربران و سیستم
              </p>
            </div>
            <SvgIcon name="chevron-right" :size="20" class="text-gray-400" />
          </div>
        </UCard>
      </div>
    </div>

    <!-- Auto Login Processing -->
    <div v-else class="space-y-6">
      <!-- Back Button -->
      <UButton
        icon="arrow-left"
        variant="ghost"
        size="sm"
        @click="selectedRole = null"
        class="mb-4 min-h-[44px]"
      >
        {{ $t('common.back') }}
      </UButton>

      <!-- Role Badge -->
      <div class="flex items-center justify-center mb-6">
        <UBadge 
          :color="getRoleColor(selectedRole)"
          size="lg"
          variant="soft"
        >
          <UIcon :name="getRoleIcon(selectedRole)" class="w-4 h-4 mr-2" />
          {{ $t(`auth.${selectedRole}`) }}
        </UBadge>
      </div>

      <!-- Loading State -->
      <div class="text-center py-8">
        <div class="flex justify-center mb-4">
          <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          {{ $t('auth.loggingIn') }}
        </h3>
        <p class="text-gray-600 dark:text-gray-400">
          {{ $t('auth.authenticating') }}
        </p>
      </div>

      <!-- Register Link -->
      <div class="text-center">
        <p class="text-sm text-gray-600 dark:text-gray-400">
          {{ $t('auth.dontHaveAccount') }}
          <UButton
            variant="link"
            size="sm"
            @click="navigateTo('/auth/register')"
          >
            {{ $t('auth.register') }}
          </UButton>
        </p>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">

// Set layout
definePageMeta({
  layout: 'auth'
})

// Get role from URL query parameter
const route = useRoute()
const selectedRole = ref<'resident' | 'tourist' | 'admin' | null>(
  (route.query.role as 'resident' | 'tourist' | 'admin') || null
)

// Store
const store = useAuthStore()
const { login, isLoading, hasStoredRole, autoLoginWithStoredRole, setSelectedRole } = store

// Methods
const selectRole = async (role: 'resident' | 'tourist' | 'admin') => {
  selectedRole.value = role
  setSelectedRole(role)
  
  // Automatically login with the selected role
  await handleLogin(role)
}

const getRoleColor = (role: string) => {
  const colors = {
    resident: 'blue',
    tourist: 'green',
    admin: 'red'
  }
  return colors[role] || 'gray'
}

const getRoleIcon = (role: string) => {
  const icons = {
    resident: 'home',
    tourist: 'camera',
    admin: 'cog-6-tooth'
  }
  return icons[role] || 'user'
}

const getRedirectPathByRole = (role: 'resident' | 'tourist' | 'admin') => {
  if (role === 'admin') return '/admin'
  if (role === 'tourist') return '/dashboard/tourist'
  if (role === 'resident') return '/dashboard/resident'
  return '/dashboard'
}

const handleLogin = async (role: 'resident' | 'tourist' | 'admin') => {
  const result = await login({
    identifier: 'demo', // Auto-use demo identifier
    role: role
  })

  if (result.success) {
    // Redirect based on role
    const redirectPath = getRedirectPathByRole(role)
    await navigateTo(redirectPath)
  } else {
    // Show error toast
    const toast = useToast()
    toast.add({
      title: 'ورود ناموفق',
      description: result.error || 'احراز هویت ناموفق بود',
      color: 'red'
    })
    
    // Reset selected role on error
    selectedRole.value = null
  }
}


// Check if user is already authenticated
const { isAuthenticated } = useAuthStore()
watchEffect(() => {
  if (isAuthenticated) {
    const role = (store.selectedRole || selectedRole.value || 'resident') as 'resident' | 'tourist' | 'admin'
    const redirectPath = getRedirectPathByRole(role)
    navigateTo(redirectPath)
  }
})

// Auto-login if role is provided in URL
watchEffect(() => {
  if (selectedRole.value && !isAuthenticated) {
    handleLogin(selectedRole.value)
  }
})

// Auto-login with stored role on page load
onMounted(async () => {
  // If user has a stored role and is not authenticated, auto-login
  if (hasStoredRole() && !isAuthenticated) {
    const success = await autoLoginWithStoredRole()
    if (success) {
      // Redirect based on role
      const storedRole = store.selectedRole as 'resident' | 'tourist' | 'admin'
      const redirectPath = getRedirectPathByRole(storedRole)
      await navigateTo(redirectPath)
    }
  }
})

// If already authenticated but URL requests a different role, re-login with that role
watchEffect(async () => {
  const urlRole = route.query.role as 'resident' | 'tourist' | 'admin' | undefined
  if (isAuthenticated && urlRole && store.user?.role !== urlRole) {
    await login({ identifier: 'demo', role: urlRole })
    const redirectPath = getRedirectPathByRole(urlRole)
    navigateTo(redirectPath)
  }
})
</script>
