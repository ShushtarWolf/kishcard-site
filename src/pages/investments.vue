<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="space-y-8">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div>
        <h1 class="text-3xl font-bold text-gray-900 dark:text-white">
          {{ $t('investments.title') }}
        </h1>
        <p class="text-gray-600 dark:text-gray-400 mt-2">
          پیگیری پرتفوی سرمایه‌گذاری و عملکرد
        </p>
      </div>
    </div>

    <!-- Portfolio Summary -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <UCard class="glass-card bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div class="flex items-center justify-between">
          <div>
            <h2 class="text-lg font-semibold mb-2">{{ $t('investments.totalInvested') }}</h2>
            <p class="text-3xl font-bold">{{ formatAmount(totalInvested) }}</p>
          </div>
          <SvgIcon name="building-office" :size="48" class="text-white/80" />
        </div>
      </UCard>

      <UCard class="glass-card bg-gradient-to-r from-green-600 to-emerald-600 text-white">
        <div class="flex items-center justify-between">
          <div>
            <h2 class="text-lg font-semibold mb-2">{{ $t('investments.currentValue') }}</h2>
            <p class="text-3xl font-bold">{{ formatAmount(currentValue) }}</p>
          </div>
          <SvgIcon name="chart-bar" :size="48" class="text-white/80" />
        </div>
      </UCard>

      <UCard class="glass-card bg-gradient-to-r from-purple-600 to-violet-600 text-white">
        <div class="flex items-center justify-between">
          <div>
            <h2 class="text-lg font-semibold mb-2">{{ $t('investments.totalReturns') }}</h2>
            <p class="text-3xl font-bold">{{ formatAmount(totalReturns) }}</p>
          </div>
          <SvgIcon name="currency-dollar" :size="48" class="text-white/80" />
        </div>
      </UCard>
    </div>

    <!-- Investment Holdings -->
    <UCard class="glass-card">
      <template #header>
        <h2 class="text-xl font-semibold">{{ $t('investments.sukukHoldings') }}</h2>
      </template>

      <div v-if="userInvestments.length === 0" class="text-center py-12">
        <SvgIcon name="building-office" :size="64" class="text-gray-400 mx-auto mb-4" />
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          هنوز سرمایه‌گذاری‌ای انجام نشده
        </h3>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          برای ساخت پرتفوی خود، سرمایه‌گذاری را آغاز کنید.
        </p>
        <UButton class="glass-button-primary" @click="navigateTo('/projects')">
          {{ $t('projects.browseProjects') }}
        </UButton>
      </div>

      <div v-else class="space-y-4">
        <div
          v-for="investment in userInvestments"
          :key="investment.id"
          class="border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:shadow-md transition-ios"
        >
          <div class="flex items-start justify-between">
            <div class="flex-1">
              <div class="flex items-center space-x-3 rtl:space-x-reverse mb-3">
                <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                  <SvgIcon name="building-office" :size="24" class="text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h3 class="text-lg font-semibold text-gray-900 dark:text-white">
                    {{ getProjectTitle(investment.projectId) }}
                  </h3>
                  <p class="text-sm text-gray-500 dark:text-gray-400">
                    {{ $t('investments.unitsOwned') }}: {{ investment.units }}
                  </p>
                </div>
              </div>

              <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p class="text-sm text-gray-600 dark:text-gray-400">{{ $t('investments.investmentAmount') }}</p>
                  <p class="font-semibold text-gray-900 dark:text-white">
                    {{ formatAmount(investment.amount) }}
                  </p>
                </div>
                <div>
                  <p class="text-sm text-gray-600 dark:text-gray-400">{{ $t('investments.expectedReturn') }}</p>
                  <p class="font-semibold text-green-600 dark:text-green-400">
                    {{ formatAmount(investment.expectedReturn) }}
                  </p>
                </div>
                <div>
                  <p class="text-sm text-gray-600 dark:text-gray-400">{{ $t('investments.actualReturn') }}</p>
                  <p class="font-semibold text-blue-600 dark:text-blue-400">
                    {{ formatAmount(investment.actualReturn || 0) }}
                  </p>
                </div>
                <div>
                  <p class="text-sm text-gray-600 dark:text-gray-400">{{ $t('investments.maturityDate') }}</p>
                  <p class="font-semibold text-gray-900 dark:text-white">
                    {{ formatDate(investment.date) }}
                  </p>
                </div>
              </div>
            </div>

            <div class="text-right">
              <UBadge
                :color="getStatusColor(investment.status)"
                variant="soft"
                size="lg"
              >
                {{ getStatusLabel(investment.status) }}
              </UBadge>
            </div>
          </div>

          <div class="mt-4 flex items-center justify-between">
            <UButton
              variant="outline"
              size="sm"
              @click="navigateTo(`/projects/${investment.projectId}`)"
            >
              {{ $t('common.view') }} {{ $t('projects.projectDetails') }}
            </UButton>
            
            <UButton
              v-if="investment.status === 'active'"
              color="red"
              variant="outline"
              size="sm"
              @click="navigateTo('/investments/secondary-market')"
            >
              {{ $t('investments.sellUnits') }}
            </UButton>
          </div>
        </div>
      </div>
    </UCard>

    <!-- Secondary Market -->
    <UCard class="glass-card">
      <template #header>
        <div class="flex items-center justify-between">
          <h2 class="text-xl font-semibold">{{ $t('investments.secondaryMarket') }}</h2>
          <UButton
            color="blue"
            class="glass-button-primary"
            @click="navigateTo('/investments/secondary-market')"
          >
            {{ $t('common.view') }} {{ $t('investments.secondaryMarket') }}
          </UButton>
        </div>
      </template>

      <div class="text-center py-8">
        <SvgIcon name="arrow-path" :size="64" class="text-gray-400 mx-auto mb-4" />
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          معامله صکوک شما
        </h3>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          خرید و فروش واحدهای صکوک در بازار ثانویه برای نقدشوندگی.
        </p>
        <UButton class="glass-button-primary" @click="navigateTo('/investments/secondary-market')">
          {{ $t('investments.secondaryMarket') }}
        </UButton>
      </div>
    </UCard>
    </div>
  </div>
</template>

<script setup lang="ts">
// Set page metadata
definePageMeta({
  middleware: 'auth'
})

useHead({
  title: 'سرمایه‌گذاری‌ها - نئومسکن',
  meta: [
    { name: 'description', content: 'پرتفوی سرمایه‌گذاری، بازدهی و بازار ثانویه' }
  ]
})

// Stores
const { user } = useAuthStore()
const { projects } = useProjectsStore()

// Computed properties
const currentLocale = computed(() => useNuxtApp().$i18n.locale.value)

const userInvestments = computed(() => {
  if (!user.value) return []
  return useProjectsStore().userInvestments(user.value.id)
})

const totalInvested = computed(() => 
  userInvestments.value.reduce((sum, inv) => sum + inv.amount, 0)
)

const currentValue = computed(() => 
  userInvestments.value.reduce((sum, inv) => sum + (inv.actualReturn || inv.expectedReturn), 0)
)

const totalReturns = computed(() => 
  userInvestments.value.reduce((sum, inv) => sum + (inv.actualReturn || 0), 0)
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

const getProjectTitle = (projectId: string): string => {
  const project = projects.find(p => p.id === projectId)
  if (!project) return 'Unknown Project'
  return currentLocale.value === 'fa' ? project.title : project.titleEn
}

const getStatusColor = (status: string): string => {
  const colors = {
    active: 'green',
    completed: 'blue',
    cancelled: 'red'
  }
  return colors[status] || 'gray'
}

const getStatusLabel = (status: string): string => {
  const labels: Record<string, string> = {
    active: 'فعال',
    completed: 'تکمیل‌شده',
    cancelled: 'لغوشده'
  }
  return labels[status] || status
}
</script>
