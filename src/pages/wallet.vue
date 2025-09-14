<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="space-y-8">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div>
        <h1 class="text-3xl font-bold text-gray-900 dark:text-white">
          {{ $t('wallet.title') }}
        </h1>
        <p class="text-gray-600 dark:text-gray-400 mt-2">
          مدیریت کیف پول دیجیتال و مشاهده تاریخچه تراکنش‌ها
        </p>
      </div>
      
      <div class="flex items-center space-x-3 rtl:space-x-reverse">
        <UButton
          color="green"
          class="glass-button-success"
          @click="showAddFundsModal = true"
        >
          <SvgIcon name="plus" :size="16" class="mr-2" />
          {{ $t('wallet.addFunds') }}
        </UButton>
        
        <UButton
          color="blue"
          class="glass-button-primary"
          variant="outline"
          @click="showWithdrawModal = true"
        >
          <SvgIcon name="minus" :size="16" class="mr-2" />
          {{ $t('wallet.withdraw') }}
        </UButton>
      </div>
    </div>

      <!-- Balance Card -->
      <UCard class="glass-card bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6">
      <div class="flex items-center justify-between">
        <div>
          <h2 class="text-2xl font-bold mb-2">{{ $t('wallet.balance') }}</h2>
          <p class="text-4xl font-bold mb-2">{{ formatAmount(balance) }}</p>
          <p class="text-blue-100">موجود برای سرمایه‌گذاری و تراکنش‌ها</p>
        </div>
        <div class="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
          <SvgIcon name="credit-card" :size="40" class="text-white" />
        </div>
      </div>
    </UCard>

    <!-- Kishvandi NFC Card Preview (ISO/IEC 7810 ID-1 ratio 85.6×53.98) -->
    <div class="relative w-full max-w-[400px] mx-auto" style="aspect-ratio:85.6/53.98" role="img" aria-label="کارت کیشوندی با NFC فعال">
      <div class="absolute inset-0 rounded-2xl overflow-hidden bg-gradient-to-br from-sky-600 via-sky-700 to-indigo-800 text-white shadow ring-1 ring-white/10">
        <div class="h-full w-full p-5 sm:p-6 flex flex-col">
          <div class="flex items-center justify-between">
            <span class="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
              <span class="h-2 w-2 rounded-full bg-emerald-400"></span>
              NFC فعال
            </span>
            <SvgIcon name="wifi" :size="20" class="text-white/80" aria-hidden="true" />
          </div>
          <div class="mt-auto">
            <p class="text-[13px] text-white/85">کارت کیشوندی</p>
            <p class="mt-1 tracking-widest text-xl sm:text-2xl font-bold select-all">
              ۶۲۷۴ ۱۲۳۴ ۵۶۷۸ ۹۰۱۲
            </p>
            <div class="mt-2 flex items-center justify-between text-[11px] sm:text-xs text-white/85">
              <span>اعتبار تا: ۱۴۰۸/۱۲</span>
              <span>CVV2: •••</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Stats Cards -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <UCard class="glass-card">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400">
              {{ $t('investments.totalInvested') }}
            </p>
            <p class="text-2xl font-bold text-gray-900 dark:text-white">
              {{ formatAmount(totalInvested) }}
            </p>
          </div>
          <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
            <SvgIcon name="building-office" :size="24" class="text-blue-600 dark:text-blue-400" />
          </div>
        </div>
      </UCard>

      <UCard class="glass-card">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400">
              {{ $t('investments.totalReturns') }}
            </p>
            <p class="text-2xl font-bold text-gray-900 dark:text-white">
              {{ formatAmount(totalReturns) }}
            </p>
          </div>
          <div class="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
            <SvgIcon name="currency-dollar" :size="24" class="text-green-600 dark:text-green-400" />
          </div>
        </div>
      </UCard>

      <UCard class="glass-card">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400">
              {{ $t('wallet.commission') }}
            </p>
            <p class="text-2xl font-bold text-gray-900 dark:text-white">
              {{ formatAmount(totalCommissions) }}
            </p>
          </div>
          <div class="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
            <SvgIcon name="gift" :size="24" class="text-purple-600 dark:text-purple-400" />
          </div>
        </div>
      </UCard>
    </div>

    <!-- Transaction History -->
    <UCard class="glass-card">
      <template #header>
        <div class="flex items-center justify-between">
          <h2 class="text-xl font-semibold">{{ $t('wallet.transactionHistory') }}</h2>
          
          <div class="flex items-center space-x-3 rtl:space-x-reverse">
            <!-- Filter -->
            <USelectMenu
              v-model="selectedType"
              :options="transactionTypeOptions"
              :placeholder="$t('wallet.filterByType')"
              class="w-48"
            />
            
            <!-- Search -->
            <UInput
              v-model="searchQuery"
              :placeholder="$t('wallet.searchTransactions')"
              icon="magnifying-glass"
              class="w-64"
            />
          </div>
        </div>
      </template>

      <div v-if="isLoading" class="space-y-4">
        <div v-for="i in 5" :key="i" class="animate-pulse">
          <div class="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
            <div class="flex items-center space-x-3 rtl:space-x-reverse">
              <div class="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
              <div class="space-y-2">
                <div class="h-4 bg-gray-200 dark:bg-gray-700 rounded w-32"></div>
                <div class="h-3 bg-gray-200 dark:bg-gray-700 rounded w-24"></div>
              </div>
            </div>
            <div class="space-y-2">
              <div class="h-4 bg-gray-200 dark:bg-gray-700 rounded w-20"></div>
              <div class="h-3 bg-gray-200 dark:bg-gray-700 rounded w-16"></div>
            </div>
          </div>
        </div>
      </div>

      <div v-else-if="filteredTransactions.length === 0" class="text-center py-12">
        <SvgIcon name="credit-card" :size="64" class="text-gray-400 mx-auto mb-4" />
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          {{ $t('common.noData') }}
        </h3>
        <p class="text-gray-600 dark:text-gray-400">
          تاریخچه تراکنش‌های شما پس از شروع استفاده از کیف پول در اینجا نمایش داده می‌شود.
        </p>
      </div>

      <div v-else class="space-y-4">
        <div
          v-for="transaction in filteredTransactions"
          :key="transaction.id"
          class="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-shadow"
        >
          <div class="flex items-center space-x-3 rtl:space-x-reverse">
            <div class="w-10 h-10 rounded-full flex items-center justify-center"
                 :class="getTransactionIconClass(transaction.type)">
              <SvgIcon :name="getTransactionIcon(transaction.type)" :size="20" />
            </div>
            <div>
              <p class="font-medium text-gray-900 dark:text-white">
                {{ transaction.description }}
              </p>
              <div class="flex items-center space-x-2 rtl:space-x-reverse text-sm text-gray-500 dark:text-gray-400">
                <span>{{ formatDate(transaction.date) }}</span>
                <span>•</span>
                <span>{{ $t(`wallet.${transaction.type}`) }}</span>
                <UBadge
                  v-if="transaction.status !== 'completed'"
                  :color="getStatusColor(transaction.status)"
                  variant="soft"
                  size="xs"
                >
                  {{ transaction.status }}
                </UBadge>
              </div>
            </div>
          </div>
          <div class="text-right">
            <p class="font-semibold text-lg"
               :class="transaction.amount > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'">
              {{ transaction.amount > 0 ? '+' : '' }}{{ formatAmount(transaction.amount) }}
            </p>
            <p v-if="transaction.reference" class="text-xs text-gray-500 dark:text-gray-400">
              مرجع: {{ transaction.reference }}
            </p>
          </div>
        </div>
      </div>
    </UCard>

    <!-- Add Funds Modal -->
    <UModal v-model="showAddFundsModal">
      <UCard class="glass-card">
        <template #header>
          <h3 class="text-lg font-semibold">{{ $t('wallet.addFunds') }}</h3>
        </template>

        <UForm @submit="handleAddFunds" class="space-y-4">
          <UFormGroup :label="$t('wallet.amount')" required>
            <UInput
              v-model.number="addFundsAmount"
              type="number"
              :min="1000000"
              :step="1000000"
              :placeholder="formatAmount(1000000)"
            />
          </UFormGroup>

          <UFormGroup :label="$t('wallet.paymentMethod')" required>
            <USelectMenu
              v-model="paymentMethod"
              :options="paymentMethods"
              :placeholder="$t('wallet.selectPaymentMethod')"
            />
          </UFormGroup>

          <div class="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
            <div class="flex items-center justify-between text-sm">
              <span class="text-gray-600 dark:text-gray-400">{{ $t('wallet.amountToAdd') }}</span>
              <span class="font-semibold text-blue-600 dark:text-blue-400">
                {{ formatAmount(addFundsAmount) }}
              </span>
            </div>
          </div>
        </UForm>

        <template #footer>
          <div class="flex justify-end space-x-2 rtl:space-x-reverse">
            <UButton
              variant="ghost"
              @click="showAddFundsModal = false"
            >
              {{ $t('common.cancel') }}
            </UButton>
            <UButton
              @click="handleAddFunds"
              :loading="isLoading"
              :disabled="!addFundsAmount || addFundsAmount < 1000000"
            >
              {{ $t('wallet.addFunds') }}
            </UButton>
          </div>
        </template>
      </UCard>
    </UModal>

    <!-- Withdraw Modal -->
    <UModal v-model="showWithdrawModal">
      <UCard class="glass-card">
        <template #header>
          <h3 class="text-lg font-semibold">{{ $t('wallet.withdraw') }}</h3>
        </template>

        <UForm @submit="handleWithdraw" class="space-y-4">
          <UFormGroup :label="$t('wallet.amount')" required>
            <UInput
              v-model.number="withdrawAmount"
              type="number"
              :min="1000000"
              :max="balance"
              :step="1000000"
              :placeholder="formatAmount(1000000)"
            />
          </UFormGroup>

          <UFormGroup :label="$t('wallet.withdrawalMethod')" required>
            <USelectMenu
              v-model="withdrawMethod"
              :options="withdrawMethods"
              :placeholder="$t('wallet.selectWithdrawalMethod')"
            />
          </UFormGroup>

          <div class="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg">
            <div class="flex items-center justify-between text-sm">
              <span class="text-gray-600 dark:text-gray-400">موجودی موجود</span>
              <span class="font-semibold text-orange-600 dark:text-orange-400">
                {{ formatAmount(balance) }}
              </span>
            </div>
          </div>
        </UForm>

        <template #footer>
          <div class="flex justify-end space-x-2 rtl:space-x-reverse">
            <UButton
              variant="ghost"
              @click="showWithdrawModal = false"
            >
              {{ $t('common.cancel') }}
            </UButton>
            <UButton
              @click="handleWithdraw"
              :loading="isLoading"
              :disabled="!withdrawAmount || withdrawAmount > balance"
            >
              {{ $t('wallet.withdraw') }}
            </UButton>
          </div>
        </template>
      </UCard>
    </UModal>
    </div>
  </div>
</template>

<script setup lang="ts">
// Set page metadata
definePageMeta({
  middleware: 'auth'
})

useHead({
  title: 'کیف پول - نئومسکن',
  meta: [
    { name: 'description', content: 'مدیریت موجودی، تراکنش‌ها و برداشت/واریز' }
  ]
})

// Stores
const { 
  balance, 
  transactions, 
  totalInvested, 
  totalReturns, 
  totalCommissions,
  addFunds, 
  withdraw, 
  isLoading 
} = useWalletStore()

// Reactive state
const showAddFundsModal = ref(false)
const showWithdrawModal = ref(false)
const addFundsAmount = ref(0)
const withdrawAmount = ref(0)
const paymentMethod = ref('')
const withdrawMethod = ref('')
const selectedType = ref('all')
const searchQuery = ref('')

// Computed properties
const currentLocale = computed(() => useNuxtApp().$i18n.locale.value)

const transactionTypeOptions = computed(() => [
  { label: $t('wallet.allTypes'), value: 'all' },
  { label: $t('wallet.credit'), value: 'credit' },
  { label: $t('wallet.debit'), value: 'debit' },
  { label: $t('wallet.investment'), value: 'investment' },
  { label: $t('wallet.return'), value: 'return' },
  { label: $t('wallet.commission'), value: 'commission' },
  { label: $t('wallet.refund'), value: 'refund' }
])

const paymentMethods = computed(() => [
  { label: $t('wallet.bankTransfer'), value: 'bank_transfer' },
  { label: $t('wallet.creditCard'), value: 'credit_card' },
  { label: $t('wallet.debitCard'), value: 'debit_card' }
])

const withdrawMethods = computed(() => [
  { label: $t('wallet.bankTransfer'), value: 'bank_transfer' },
  { label: $t('wallet.cashPickup'), value: 'cash_pickup' }
])

const filteredTransactions = computed(() => {
  let filtered = [...transactions]

  // Filter by type
  if (selectedType.value !== 'all') {
    filtered = filtered.filter(t => t.type === selectedType.value)
  }

  // Filter by search query
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(t => 
      t.description.toLowerCase().includes(query) ||
      t.reference?.toLowerCase().includes(query)
    )
  }

  return filtered
})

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
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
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

const getStatusColor = (status: string): string => {
  const colors = {
    completed: 'green',
    pending: 'yellow',
    failed: 'red'
  }
  return colors[status] || 'gray'
}

// Methods
const handleAddFunds = async () => {
  if (!addFundsAmount.value || !paymentMethod.value) return

  const walletStore = useWalletStore()
  const result = await walletStore.addFunds(addFundsAmount.value, paymentMethod.value, 'user-1')

  if (result.success) {
    const toast = useToast()
    toast.add({
      title: 'موجودی افزوده شد',
      description: `${formatAmount(addFundsAmount.value)} به کیف پول شما افزوده شد`,
      color: 'green'
    })

    showAddFundsModal.value = false
    addFundsAmount.value = 0
    paymentMethod.value = ''
  } else {
    const toast = useToast()
    toast.add({
      title: $t('auth.failedToAddFunds'),
      description: result.error || $t('common.pleaseTryAgainLater'),
      color: 'red'
    })
  }
}

const handleWithdraw = async () => {
  if (!withdrawAmount.value || !withdrawMethod.value) return

  const walletStore = useWalletStore()
  const result = await walletStore.withdraw(withdrawAmount.value, withdrawMethod.value)

  if (result.success) {
    const toast = useToast()
    toast.add({
      title: 'درخواست برداشت ارسال شد',
      description: `برداشت ${formatAmount(withdrawAmount.value)} پردازش شد`,
      color: 'green'
    })

    showWithdrawModal.value = false
    withdrawAmount.value = 0
    withdrawMethod.value = ''
  } else {
    const toast = useToast()
    toast.add({
      title: 'برداشت ناموفق',
      description: result.error || 'لطفاً مجدداً تلاش کنید',
      color: 'red'
    })
  }
}

// Lifecycle
onMounted(async () => {
  // Fetch wallet data
  const walletStore = useWalletStore()
  await walletStore.fetchTransactions('user-1') // Use demo user ID
})
</script>
