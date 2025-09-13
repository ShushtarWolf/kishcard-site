<template>
  <div class="space-y-8">
    <!-- Header -->
    <div>
      <h1 class="text-3xl font-bold text-gray-900 dark:text-white">
        {{ $t('admin.dashboard') }}
      </h1>
      <p class="text-gray-600 dark:text-gray-400 mt-2">
        نمای کلی سیستم و داشبورد مدیریت
      </p>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <UCard class="glass-card">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400">
              {{ $t('admin.totalUsers') }}
            </p>
            <p class="text-3xl font-bold text-gray-900 dark:text-white">
              {{ stats.totalUsers }}
            </p>
            <p class="text-sm text-green-600 dark:text-green-400">
              +12% از ماه گذشته
            </p>
          </div>
          <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
            <SvgIcon name="users" :size="24" class="text-blue-600 dark:text-blue-400" />
          </div>
        </div>
      </UCard>

      <UCard class="glass-card">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400">
              {{ $t('admin.totalProjects') }}
            </p>
            <p class="text-3xl font-bold text-gray-900 dark:text-white">
              {{ stats.totalProjects }}
            </p>
            <p class="text-sm text-green-600 dark:text-green-400">
              +3 new this week
            </p>
          </div>
          <div class="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
            <SvgIcon name="building-office" :size="24" class="text-green-600 dark:text-green-400" />
          </div>
        </div>
      </UCard>

      <UCard class="glass-card">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400">
              {{ $t('admin.totalInvestments') }}
            </p>
            <p class="text-3xl font-bold text-gray-900 dark:text-white">
              {{ formatAmount(stats.totalInvestments) }}
            </p>
            <p class="text-sm text-green-600 dark:text-green-400">
              +8% from last month
            </p>
          </div>
          <div class="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
            <SvgIcon name="currency-dollar" :size="24" class="text-purple-600 dark:text-purple-400" />
          </div>
        </div>
      </UCard>

      <UCard class="glass-card">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400">
              Pending Approvals
            </p>
            <p class="text-3xl font-bold text-gray-900 dark:text-white">
              {{ stats.pendingApprovals }}
            </p>
            <p class="text-sm text-orange-600 dark:text-orange-400">
              Requires attention
            </p>
          </div>
          <div class="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center">
            <SvgIcon name="exclamation-triangle" :size="24" class="text-orange-600 dark:text-orange-400" />
          </div>
        </div>
      </UCard>
    </div>

    <!-- Main Content Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Left Column -->
      <div class="lg:col-span-2 space-y-8">
        <!-- Recent Projects -->
        <UCard class="glass-card">
          <template #header>
            <div class="flex items-center justify-between">
              <h2 class="text-xl font-semibold">پروژه‌های اخیر</h2>
              <UButton
                variant="ghost"
                size="sm"
                @click="navigateTo('/admin/projects')"
              >
                View All
              </UButton>
            </div>
          </template>

          <div class="space-y-4">
            <div
              v-for="project in recentProjects"
              :key="project.id"
              class="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg"
            >
              <div class="flex items-center space-x-3 rtl:space-x-reverse">
                <div class="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                  <SvgIcon name="building-office" :size="20" class="text-gray-400" />
                </div>
                <div>
                  <h3 class="font-medium text-gray-900 dark:text-white">
                    {{ project.title }}
                  </h3>
                  <p class="text-sm text-gray-500 dark:text-gray-400">
                    {{ project.developer }} • {{ formatDate(project.createdAt) }}
                  </p>
                </div>
              </div>
              <div class="flex items-center space-x-2 rtl:space-x-reverse">
                <UBadge
                  :color="getStatusColor(project.status)"
                  variant="soft"
                >
                  {{ project.status }}
                </UBadge>
                <UButton
                  v-if="project.status === 'pending'"
                  size="xs"
                  color="green"
                  class="glass-button-success"
                  @click="approveProject(project.id)"
                >
                  {{ $t('admin.approve') }}
                </UButton>
              </div>
            </div>
          </div>
        </UCard>

        <!-- Recent Transactions -->
        <UCard class="glass-card">
          <template #header>
            <div class="flex items-center justify-between">
              <h2 class="text-xl font-semibold">تراکنش‌های اخیر</h2>
              <UButton
                variant="ghost"
                size="sm"
                @click="navigateTo('/admin/transactions')"
              >
                View All
              </UButton>
            </div>
          </template>

          <div class="space-y-4">
            <div
              v-for="transaction in recentTransactions"
              :key="transaction.id"
              class="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg"
            >
              <div class="flex items-center space-x-3 rtl:space-x-reverse">
                <div class="w-10 h-10 rounded-full flex items-center justify-center"
                     :class="getTransactionIconClass(transaction.type)">
                  <UIcon :name="getTransactionIcon(transaction.type)" class="w-5 h-5" />
                </div>
                <div>
                  <h3 class="font-medium text-gray-900 dark:text-white">
                    {{ transaction.description }}
                  </h3>
                  <p class="text-sm text-gray-500 dark:text-gray-400">
                    {{ transaction.userName }} • {{ formatDate(transaction.date) }}
                  </p>
                </div>
              </div>
              <div class="text-right">
                <p class="font-semibold"
                   :class="transaction.amount > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'">
                  {{ transaction.amount > 0 ? '+' : '' }}{{ formatAmount(transaction.amount) }}
                </p>
                <UBadge
                  :color="getStatusColor(transaction.status)"
                  variant="soft"
                  size="xs"
                >
                  {{ transaction.status }}
                </UBadge>
              </div>
            </div>
          </div>
        </UCard>
      </div>

      <!-- Right Column -->
      <div class="space-y-8">
        <!-- Quick Actions -->
        <UCard class="glass-card">
          <template #header>
            <h2 class="text-xl font-semibold">اقدامات سریع</h2>
          </template>

          <div class="space-y-3">
            <UButton
              color="blue"
              class="glass-button-primary"
              variant="outline"
              block
              @click="navigateTo('/admin/projects')"
            >
              <SvgIcon name="building-office" :size="20" class="mr-2" />
              مدیریت پروژه‌ها
            </UButton>

            <UButton
              color="green"
              class="glass-button-success"
              variant="outline"
              block
              @click="navigateTo('/admin/users')"
            >
              <SvgIcon name="users" :size="20" class="mr-2" />
              مدیریت کاربران
            </UButton>

            <UButton
              color="purple"
              class="glass-button-primary"
              variant="outline"
              block
              @click="navigateTo('/admin/transactions')"
            >
              <SvgIcon name="credit-card" :size="20" class="mr-2" />
              مشاهده تراکنش‌ها
            </UButton>

            <UButton
              color="orange"
              class="glass-button-warning"
              variant="outline"
              block
              @click="navigateTo('/admin/reports')"
            >
              <SvgIcon name="chart-bar" :size="20" class="mr-2" />
              تولید گزارش‌ها
            </UButton>
          </div>
        </UCard>

        <!-- System Alerts -->
        <UCard class="glass-card">
          <template #header>
            <h2 class="text-xl font-semibold">هشدارهای سیستم</h2>
          </template>

          <div class="space-y-3">
            <div
              v-for="alert in systemAlerts"
              :key="alert.id"
              class="p-3 rounded-lg border"
              :class="getAlertClass(alert.type)"
            >
              <div class="flex items-start space-x-2 rtl:space-x-reverse">
                <UIcon :name="getAlertIcon(alert.type)" class="w-5 h-5 mt-0.5" />
                <div class="flex-1">
                  <h4 class="font-medium text-sm">{{ alert.title }}</h4>
                  <p class="text-xs text-gray-600 dark:text-gray-400 mt-1">
                    {{ alert.message }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </UCard>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Set page metadata
definePageMeta({
  middleware: 'admin'
})

// Reactive state
const stats = ref({
  totalUsers: 1247,
  totalProjects: 23,
  totalInvestments: 125000000000, // 125B Rial
  pendingApprovals: 5
})

const recentProjects = ref([
  {
    id: '1',
    title: 'Kish Residential Complex',
    developer: 'Kish Development Company',
    status: 'pending',
    createdAt: '2024-02-15'
  },
  {
    id: '2',
    title: 'Kish Mall Commercial Center',
    developer: 'Kish Investment Group',
    status: 'approved',
    createdAt: '2024-02-10'
  },
  {
    id: '3',
    title: 'Luxury Kish Hotel',
    developer: 'Kish Hotel Company',
    status: 'funding',
    createdAt: '2024-02-05'
  }
])

const recentTransactions = ref([
  {
    id: '1',
    type: 'investment',
    description: 'Investment in Kish Residential Complex',
    userName: 'Ahmad Ahmadi',
    amount: -10000000,
    status: 'completed',
    date: '2024-02-15'
  },
  {
    id: '2',
    type: 'return',
    description: 'Monthly return payment',
    userName: 'Sara Mohammadi',
    amount: 500000,
    status: 'completed',
    date: '2024-02-14'
  },
  {
    id: '3',
    type: 'commission',
    description: 'Affiliate commission',
    userName: 'Ali Rezaei',
    amount: 200000,
    status: 'pending',
    date: '2024-02-13'
  }
])

const systemAlerts = ref([
  {
    id: '1',
    type: 'warning',
    title: 'Low Balance Alert',
    message: 'System wallet balance is below recommended threshold'
  },
  {
    id: '2',
    type: 'info',
    title: 'New Project Submission',
    message: '3 new projects are waiting for approval'
  },
  {
    id: '3',
    type: 'success',
    title: 'System Update',
    message: 'Latest security patches have been applied successfully'
  }
])

// Computed properties
const currentLocale = computed(() => useNuxtApp().$i18n.locale.value)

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

const getStatusColor = (status: string): string => {
  const colors = {
    pending: 'yellow',
    approved: 'green',
    funding: 'blue',
    completed: 'green',
    rejected: 'red'
  }
  return colors[status] || 'gray'
}

const getTransactionIcon = (type: string): string => {
  const icons = {
    investment: 'building-office',
    return: 'currency-dollar',
    commission: 'gift',
    credit: 'arrow-down-circle',
    debit: 'arrow-up-circle'
  }
  return icons[type] || 'currency-dollar'
}

const getTransactionIconClass = (type: string): string => {
  const classes = {
    investment: 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400',
    return: 'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400',
    commission: 'bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400',
    credit: 'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400',
    debit: 'bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400'
  }
  return classes[type] || 'bg-gray-100 dark:bg-gray-900 text-gray-600 dark:text-gray-400'
}

const getAlertClass = (type: string): string => {
  const classes = {
    warning: 'border-yellow-200 bg-yellow-50 dark:border-yellow-800 dark:bg-yellow-900/20',
    info: 'border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-900/20',
    success: 'border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-900/20',
    error: 'border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/20'
  }
  return classes[type] || 'border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800'
}

const getAlertIcon = (type: string): string => {
  const icons = {
    warning: 'exclamation-triangle',
    info: 'information-circle',
    success: 'check-circle',
    error: 'x-circle'
  }
  return icons[type] || 'information-circle'
}

// Methods
const approveProject = async (projectId: string) => {
  const toast = useToast()
  toast.add({
    title: 'Project Approved',
    description: 'The project has been approved successfully',
    color: 'green'
  })

  // Update project status
  const project = recentProjects.value.find(p => p.id === projectId)
  if (project) {
    project.status = 'approved'
  }
}
</script>
