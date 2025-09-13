<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="space-y-8">
      <!-- Welcome Section -->
      <div class="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 lg:p-8 text-white">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-3xl font-bold mb-2">
            {{ $t('dashboard.welcome') }}, {{ user?.firstName }}!
          </h1>
          <p class="text-blue-100 text-lg">
            {{ $t('app.tagline') }}
          </p>
        </div>
        <div class="hidden md:block">
          <div class="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
            <SvgIcon name="home" :size="40" class="text-white" />
          </div>
        </div>
      </div>
    </div>

      <!-- Quick Stats -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        <!-- Portfolio Value -->
        <UCard class="glass-card hover:shadow-lg transition-shadow p-6 h-full flex flex-col">
          <div class="flex items-center justify-between flex-1">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">
                {{ $t('dashboard.portfolioValue') }}
              </p>
              <p class="text-2xl font-bold text-gray-900 dark:text-white">
                {{ formatAmount(totalPortfolioValue) }}
              </p>
            </div>
            <div class="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
              <SvgIcon name="chart-bar" :size="24" class="text-green-600 dark:text-green-400" />
            </div>
          </div>
          <div class="mt-4">
            <UButton size="xs" variant="outline" @click="navigateTo('/investments')" class="min-h-[44px]">
              {{ $t('investments.title') }}
            </UButton>
          </div>
        </UCard>

        <!-- Wallet Balance -->
        <UCard class="glass-card hover:shadow-lg transition-shadow p-6 h-full flex flex-col">
          <div class="flex items-center justify-between flex-1">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">
                {{ $t('dashboard.walletBalance') }}
              </p>
              <p class="text-2xl font-bold text-gray-900 dark:text-white">
                {{ formatAmount(walletBalance) }}
              </p>
            </div>
            <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
              <SvgIcon name="credit-card" :size="24" class="text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <div class="mt-4">
            <UButton size="xs" variant="outline" @click="navigateTo('/wallet')" class="min-h-[44px]">
              {{ $t('wallet.addFunds') }}
            </UButton>
          </div>
        </UCard>

        <!-- Active Investments -->
        <UCard class="glass-card hover:shadow-lg transition-shadow p-6 h-full flex flex-col">
          <div class="flex items-center justify-between flex-1">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">
                {{ $t('dashboard.activeInvestments') }}
              </p>
              <p class="text-2xl font-bold text-gray-900 dark:text-white">
                {{ activeInvestmentsCount }}
              </p>
            </div>
            <div class="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
              <SvgIcon name="building-office" :size="24" class="text-purple-600 dark:text-purple-400" />
            </div>
          </div>
          <div class="mt-4">
            <UButton size="xs" variant="outline" @click="navigateTo('/investments')" class="min-h-[44px]">
              {{ $t('common.view') }}
            </UButton>
          </div>
        </UCard>

        <!-- Upcoming Payments -->
        <UCard class="glass-card hover:shadow-lg transition-shadow p-6 h-full flex flex-col">
          <div class="flex items-center justify-between flex-1">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">
                {{ $t('dashboard.upcomingPayments') }}
              </p>
              <p class="text-2xl font-bold text-gray-900 dark:text-white">
                {{ upcomingPaymentsCount }}
              </p>
            </div>
            <div class="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center">
              <SvgIcon name="calendar" :size="24" class="text-orange-600 dark:text-orange-400" />
            </div>
          </div>
          <div class="mt-4">
            <UButton size="xs" variant="outline" @click="navigateTo('/installments')" class="min-h-[44px]">
              {{ $t('common.view') }}
            </UButton>
          </div>
        </UCard>

        <!-- Investment Advisor CTA -->
        <UCard class="glass-card hover:shadow-lg transition-shadow p-6 h-full flex flex-col">
          <div class="flex items-center justify-between flex-1">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">مشاور سرمایه‌گذاری</p>
              <p class="text-sm text-gray-500 dark:text-gray-400">پیشنهاد مالک کامل یا سبد متنوع برای سرمایه‌گذاری</p>
            </div>
            <div class="w-12 h-12 bg-sky-100 dark:bg-sky-900 rounded-lg flex items-center justify-center">
              <SvgIcon name="light-bulb" :size="24" class="text-sky-600 dark:text-sky-400" />
            </div>
          </div>
          <div class="mt-4">
            <UButton size="xs" variant="outline" @click="navigateTo('/advisor')" class="min-h-[44px]">
              رفتن به مشاور
            </UButton>
          </div>
        </UCard>
    </div>

      <!-- Main Content Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto px-4 sm:px-0">
      <!-- Left Column -->
      <div class="lg:col-span-2 space-y-6 lg:space-y-8">
        <!-- Recent Transactions -->
        <UCard class="glass-card p-6">
          <div v-if="isLoadingTransactions" class="py-8">
            <LoadingSkeleton type="list" :count="3" />
          </div>
          <template #header>
            <div class="flex items-center justify-between">
              <h3 class="text-lg font-semibold">{{ $t('dashboard.recentTransactions') }}</h3>
              <UButton
                variant="ghost"
                size="sm"
                @click="navigateTo('/wallet')"
                class="touch-target-sm"
              >
                {{ $t('dashboard.viewAll') }}
              </UButton>
            </div>
          </template>

          <div class="space-y-4">
            <div v-if="recentTransactions.length === 0" class="text-center py-8 text-gray-500">
              {{ $t('common.noData') }}
            </div>
            <div v-else>
              <div
                v-for="transaction in recentTransactions.slice(0, 5)"
                :key="transaction.id"
                class="flex items-center justify-between p-4 rounded-lg border border-gray-200 dark:border-gray-700"
              >
                <div class="flex items-center space-x-3 rtl:space-x-reverse">
                  <div class="w-10 h-10 rounded-full flex items-center justify-center"
                       :class="getTransactionIconClass(transaction.type)">
                    <SvgIcon :name="getTransactionIcon(transaction.type)" :size="20" />
                  </div>
                  <div>
                    <p class="font-medium text-gray-900 dark:text-white">
                      {{ $t(`auth.${transaction.description}`) }}
                    </p>
                    <p class="text-sm text-gray-500 dark:text-gray-400">
                      {{ formatDate(transaction.date) }}
                    </p>
                  </div>
                </div>
                <div class="text-right">
                  <p class="font-semibold"
                     :class="transaction.amount > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'">
                    {{ transaction.amount > 0 ? '+' : '' }}{{ formatAmount(transaction.amount) }}
                  </p>
                  <p class="text-sm text-gray-500 dark:text-gray-400">
                    {{ $t(`wallet.${transaction.type}`) }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </UCard>

        <!-- Active Projects (for residents) -->
        <UCard v-if="isResident" class="glass-card p-6">
          <template #header>
            <div class="flex items-center justify-between">
              <h3 class="text-lg font-semibold">{{ $t('projects.title') }}</h3>
              <UButton
                variant="ghost"
                size="sm"
                @click="navigateTo('/projects')"
              >
                {{ $t('dashboard.viewAll') }}
              </UButton>
            </div>
          </template>

          <div class="space-y-4">
            <div v-if="activeProjects.length === 0" class="text-center py-8 text-gray-500">
              {{ $t('common.noData') }}
            </div>
            <div v-else>
              <div
                v-for="project in activeProjects.slice(0, 3)"
                :key="project.id"
                class="p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow cursor-pointer"
                @click="navigateTo(`/projects/${project.id}`)"
              >
                <div class="flex items-start justify-between">
                  <div class="flex-1">
                    <h4 class="font-semibold text-gray-900 dark:text-white mb-2">
                      {{ currentLocale === 'fa' ? project.title : project.titleEn }}
                    </h4>
                    <p class="text-sm text-gray-600 dark:text-gray-400 mb-3">
                      {{ currentLocale === 'fa' ? project.description : project.descriptionEn }}
                    </p>
                    <div class="flex items-center space-x-4 rtl:space-x-reverse text-sm">
                      <span class="text-gray-500 dark:text-gray-400">
                        {{ $t('projects.expectedROI') }}: {{ project.expectedROI }}%
                      </span>
                      <span class="text-gray-500 dark:text-gray-400">
                        {{ $t('projects.neosanjScore') }}: {{ project.neosanjScore }}/10
                      </span>
                    </div>
                  </div>
                  <div class="text-right">
                    <p class="text-sm font-medium text-gray-900 dark:text-white">
                      {{ formatAmount(project.fundingRaised) }}
                    </p>
                    <p class="text-xs text-gray-500 dark:text-gray-400">
                      {{ $t('dashboard.from') }} {{ formatAmount(project.fundingTarget) }}
                    </p>
                  </div>
                </div>
                <div class="mt-3">
                  <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div class="bg-blue-600 h-2 rounded-full"
                         :style="{ width: `${(project.fundingRaised / project.fundingTarget) * 100}%` }"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </UCard>

        <!-- Tourist Services (for tourists) -->
        <UCard v-if="isTourist" class="glass-card p-6">
          <template #header>
            <div class="flex items-center justify-between">
              <h3 class="text-lg font-semibold">{{ $t('dashboard.tourismServices') }}</h3>
              <UButton
                variant="ghost"
                size="sm"
                @click="navigateTo('/reservations')"
              >
                {{ $t('common.viewAll') }}
              </UButton>
            </div>
          </template>

          <div class="space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-shadow cursor-pointer"
                   @click="navigateTo('/reservations')">
                <div class="flex items-center space-x-3 rtl:space-x-reverse">
                  <div class="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                    <SvgIcon name="calendar" :size="20" class="text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h4 class="font-semibold text-gray-900 dark:text-white">{{ $t('dashboard.reserveAttractions') }}</h4>
                    <p class="text-sm text-gray-600 dark:text-gray-400">{{ $t('dashboard.reserveAttractionsDesc') }}</p>
                  </div>
                </div>
              </div>

              <div class="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-shadow cursor-pointer"
                   @click="navigateTo('/coupons')">
                <div class="flex items-center space-x-3 rtl:space-x-reverse">
                  <div class="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                    <SvgIcon name="ticket" :size="20" class="text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <h4 class="font-semibold text-gray-900 dark:text-white">{{ $t('dashboard.discountCoupons') }}</h4>
                    <p class="text-sm text-gray-600 dark:text-gray-400">{{ $t('dashboard.discountCouponsDesc') }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </UCard>
      </div>

        <!-- Right Column -->
        <div class="space-y-6 lg:space-y-8">
          <!-- Quick Actions -->
          <UCard class="glass-card p-6">
          <template #header>
            <h3 class="text-lg font-semibold">{{ $t('dashboard.quickActions') }}</h3>
          </template>

          <div class="space-y-3">
            <!-- Resident-specific actions -->
            <template v-if="isResident">
              <UButton
                color="blue"
                variant="outline"
                block
                class="glass-button-primary"
                @click="navigateTo('/projects')"
              >
                <UIcon name="i-heroicons-building-office" :class="['w-5 h-5', isRTL ? 'ml-2' : 'mr-2']" />
                {{ $t('projects.browseProjects') }}
              </UButton>

              <UButton
                color="green"
                variant="outline"
                block
                class="glass-button-success"
                @click="navigateTo('/wallet')"
              >
                <UIcon name="i-heroicons-credit-card" :class="['w-5 h-5', isRTL ? 'ml-2' : 'mr-2']" />
                {{ $t('wallet.addFunds') }}
              </UButton>

              <UButton
                color="purple"
                variant="outline"
                block
                class="glass-button-primary"
                @click="navigateTo('/investments')"
              >
                <UIcon name="i-heroicons-chart-bar" :class="['w-5 h-5', isRTL ? 'ml-2' : 'mr-2']" />
                {{ $t('investments.title') }}
              </UButton>
            </template>

            <!-- Tourist-specific actions -->
            <template v-if="isTourist">
              <UButton
                color="blue"
                variant="outline"
                block
                class="glass-button-primary"
                @click="navigateTo('/reservations')"
              >
                <UIcon name="i-heroicons-calendar" :class="['w-5 h-5', isRTL ? 'ml-2' : 'mr-2']" />
                {{ $t('reservations.makeReservation') }}
              </UButton>

              <UButton
                color="green"
                variant="outline"
                block
                class="glass-button-success"
                @click="navigateTo('/coupons')"
              >
                <UIcon name="i-heroicons-ticket" :class="['w-5 h-5', isRTL ? 'ml-2' : 'mr-2']" />
                {{ $t('coupons.availableCoupons') }}
              </UButton>
            </template>

            <!-- Common actions for all roles -->
            <UButton
              color="orange"
              variant="outline"
              block
              class="glass-button-warning"
              @click="navigateTo('/jobs')"
            >
              <UIcon name="i-heroicons-briefcase" :class="['w-5 h-5', isRTL ? 'ml-2' : 'mr-2']" />
              {{ $t('jobs.title') }}
            </UButton>
          </div>
        </UCard>

          <!-- Notifications -->
          <UCard class="glass-card p-6">
          <template #header>
            <div class="flex items-center justify-between">
              <h3 class="text-lg font-semibold">{{ $t('notifications.title') }}</h3>
              <UBadge v-if="notifications.length > 0" color="red" variant="soft">
                {{ notifications.length }}
              </UBadge>
            </div>
          </template>

          <div v-if="notifications.length === 0" class="text-center py-4 text-gray-500 text-sm">
            {{ $t('notifications.noNotifications') }}
          </div>
          <div v-else class="flex flex-col space-y-4">
            <div
              v-for="notification in notifications.slice(0, 3)"
              :key="notification.id"
              class="glass-notification p-3 sm:p-4 rounded-lg border"
              :class="notification.unread ? 'notification-unread' : 'notification-read'"
            >
              <!-- Date header -->
              <div class="flex items-center justify-between mb-2 sm:mb-3">
                <p class="text-xs text-gray-500 dark:text-gray-400 font-medium">
                  {{ formatDate(notification.date) }}
                </p>
                <div v-if="notification.unread" class="w-2 h-2 bg-red-500 rounded-full flex-shrink-0"></div>
              </div>
              
              <!-- Message content -->
              <p class="text-sm text-gray-900 dark:text-white leading-relaxed">
                {{ notification.message }}
              </p>
            </div>
          </div>
          </UCard>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Set page metadata
definePageMeta({
  middleware: 'auth'
})

// Stores
const { user, isResident, isTourist, isAdmin } = useAuthStore()
const { balance: walletBalance, recentTransactions } = useWalletStore()
const { projects, userInvestments } = useProjectsStore()

// Computed properties
const currentLocale = computed(() => useNuxtApp().$i18n.locale.value)
const isRTL = computed(() => currentLocale.value === 'fa')

const activeProjects = computed(() => projects.filter(p => p.status === 'funding'))

const activeInvestmentsCount = computed(() => {
  if (!user.value) return 0
  return userInvestments(user.value.id).filter(inv => inv.status === 'active').length
})

const totalPortfolioValue = computed(() => {
  if (!user.value) return 0
  return userInvestments(user.value.id).reduce((sum, inv) => sum + inv.amount, 0)
})

const upcomingPaymentsCount = computed(() => {
  // Mock data - in real app, this would come from installments store
  return 2
})

const { t } = useI18n()

// Loading states
const isLoadingTransactions = ref(false)

const notifications = computed(() => [
  {
    id: '1',
    title: t('auth.paymentReminder'),
    message: t('auth.installmentPaymentDue'),
    date: new Date().toISOString(),
    unread: true,
    type: 'payment'
  },
  {
    id: '2',
    title: t('auth.investmentReturn'),
    message: t('auth.receivedFromComplex'),
    date: new Date(Date.now() - 86400000).toISOString(),
    unread: true,
    type: 'investment'
  },
  {
    id: '3',
    title: t('auth.newProjectAvailable'),
    message: t('auth.mallOpenForInvestment'),
    date: new Date(Date.now() - 172800000).toISOString(),
    unread: false,
    type: 'system'
  }
])

const unreadNotificationsCount = computed(() => 
  notifications.value.filter(n => n.unread).length
)

// Utility functions
const formatAmount = (amount: number): string => {
  return new Intl.NumberFormat(currentLocale.value === 'fa' ? 'fa-IR' : 'en-US', {
    style: 'currency',
    currency: 'IRR',
    minimumFractionDigits: 0
  }).format(amount)
}

const formatDate = (dateString: string): string => {
  return new Intl.DateTimeFormat(currentLocale.value === 'fa' ? 'fa-IR' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  }).format(new Date(dateString))
}

const getTransactionIcon = (type: string): string => {
  const icons = {
    credit: 'arrow-down-circle',
    debit: 'arrow-up-circle',
    investment: 'building-office',
    return: 'currency-dollar',
    commission: 'gift',
    refund: 'arrow-uturn-left'
  }
  return icons[type] || 'currency-dollar'
}

const getTransactionIconClass = (type: string): string => {
  const classes = {
    credit: 'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400',
    debit: 'bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400',
    investment: 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400',
    return: 'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400',
    commission: 'bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400',
    refund: 'bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-400'
  }
  return classes[type] || 'bg-gray-100 dark:bg-gray-900 text-gray-600 dark:text-gray-400'
}

// Lifecycle
onMounted(async () => {
  // Initialize stores
  useAuthStore().checkAuth()
  
  // Fetch data from APIs
  const projectsStore = useProjectsStore()
  const walletStore = useWalletStore()
  
  await Promise.all([
    projectsStore.fetchProjects(),
    walletStore.fetchTransactions('user-1') // Use demo user ID
  ])
})
</script>
