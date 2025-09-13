<template>
  <div class="space-y-8">
    <!-- Page Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold text-gray-900 dark:text-white">
          {{ $t('installments.title') }}
        </h1>
        <p class="text-gray-600 dark:text-gray-400 mt-2">
          مدیریت پرداخت‌های قسطی و پیگیری تاریخچه پرداخت‌ها
        </p>
      </div>
    </div>

    <!-- Summary Cards -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <!-- Upcoming Payments -->
      <UCard class="glass-card hover:shadow-lg transition-shadow">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400">
              {{ $t('installments.upcomingPayments') }}
            </p>
            <p class="text-2xl font-bold text-gray-900 dark:text-white">
              {{ upcomingPaymentsCount }}
            </p>
          </div>
          <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
            <SvgIcon name="calendar" :size="24" class="text-blue-600 dark:text-blue-400" />
          </div>
        </div>
      </UCard>

      <!-- Overdue Payments -->
      <UCard class="glass-card hover:shadow-lg transition-shadow">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400">
              {{ $t('installments.overduePayments') }}
            </p>
            <p class="text-2xl font-bold text-red-600 dark:text-red-400">
              {{ overduePaymentsCount }}
            </p>
          </div>
          <div class="w-12 h-12 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center">
            <SvgIcon name="exclamation-triangle" :size="24" class="text-red-600 dark:text-red-400" />
          </div>
        </div>
      </UCard>

      <!-- Total Outstanding -->
      <UCard class="glass-card hover:shadow-lg transition-shadow">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400">
              کل بدهی باقی‌مانده
            </p>
            <p class="text-2xl font-bold text-gray-900 dark:text-white">
              {{ formatAmount(totalOutstanding) }}
            </p>
          </div>
          <div class="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center">
            <SvgIcon name="currency-dollar" :size="24" class="text-orange-600 dark:text-orange-400" />
          </div>
        </div>
      </UCard>
    </div>

    <!-- Tabs -->
    <UTabs :items="tabs" class="w-full">
      <template #upcoming="{ item }">
        <div class="space-y-4">
          <div v-if="upcomingPayments.length === 0" class="text-center py-8">
            <SvgIcon name="check-circle" :size="64" class="text-green-400 mx-auto mb-4" />
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              همه چیز به‌روز است!
            </h3>
            <p class="text-gray-600 dark:text-gray-400">
              در حال حاضر پرداخت آتی‌ای ندارید.
            </p>
          </div>
          <div v-else class="space-y-4">
            <UCard
              v-for="payment in upcomingPayments"
              :key="payment.id"
              class="glass-card hover:shadow-md transition-shadow"
            >
              <div class="flex items-center justify-between">
                <div class="flex-1">
                  <div class="flex items-center space-x-3 rtl:space-x-reverse">
                    <div class="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                      <SvgIcon name="home" :size="20" class="text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <h3 class="font-semibold text-gray-900 dark:text-white">
                        {{ payment.projectName }}
                      </h3>
                      <p class="text-sm text-gray-600 dark:text-gray-400">
                        {{ $t('installments.dueDate') }}: {{ formatDate(payment.dueDate) }}
                      </p>
                    </div>
                  </div>
                </div>
                <div class="text-right">
                  <p class="text-lg font-semibold text-gray-900 dark:text-white">
                    {{ formatAmount(payment.amount) }}
                  </p>
                  <p class="text-sm text-gray-600 dark:text-gray-400">
                    {{ $t('installments.remainingBalance') }}: {{ formatAmount(payment.remainingBalance) }}
                  </p>
                </div>
                <div class="ml-4 rtl:ml-0 rtl:mr-4">
                  <UButton
                    color="blue"
                    class="glass-button-primary"
                    @click="handlePayment(payment)"
                    :loading="processingPayment === payment.id"
                  >
                    {{ $t('installments.payNow') }}
                  </UButton>
                </div>
              </div>
            </UCard>
          </div>
        </div>
      </template>

      <template #overdue="{ item }">
        <div class="space-y-4">
          <div v-if="overduePayments.length === 0" class="text-center py-8">
            <SvgIcon name="check-circle" :size="64" class="text-green-400 mx-auto mb-4" />
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              پرداخت معوقی وجود ندارد
            </h3>
            <p class="text-gray-600 dark:text-gray-400">
              عالی! همه پرداخت‌های شما به‌روز است.
            </p>
          </div>
          <div v-else class="space-y-4">
            <UCard
              v-for="payment in overduePayments"
              :key="payment.id"
              class="glass-card hover:shadow-md transition-shadow border-l-4 border-red-400"
            >
              <div class="flex items-center justify-between">
                <div class="flex-1">
                  <div class="flex items-center space-x-3 rtl:space-x-reverse">
                    <div class="w-10 h-10 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center">
                      <SvgIcon name="exclamation-triangle" :size="20" class="text-red-600 dark:text-red-400" />
                    </div>
                    <div>
                      <h3 class="font-semibold text-gray-900 dark:text-white">
                        {{ payment.projectName }}
                      </h3>
                      <p class="text-sm text-red-600 dark:text-red-400">
                        معوق از {{ formatDate(payment.dueDate) }}
                      </p>
                    </div>
                  </div>
                </div>
                <div class="text-right">
                  <p class="text-lg font-semibold text-red-600 dark:text-red-400">
                    {{ formatAmount(payment.amount) }}
                  </p>
                  <p class="text-sm text-gray-600 dark:text-gray-400">
                    {{ $t('installments.remainingBalance') }}: {{ formatAmount(payment.remainingBalance) }}
                  </p>
                </div>
                <div class="ml-4 rtl:ml-0 rtl:mr-4">
                  <UButton
                    color="red"
                    class="glass-button-red"
                    @click="handlePayment(payment)"
                    :loading="processingPayment === payment.id"
                  >
                    {{ $t('installments.payNow') }}
                  </UButton>
                </div>
              </div>
            </UCard>
          </div>
        </div>
      </template>

      <template #history="{ item }">
        <div class="space-y-4">
          <div v-if="paymentHistory.length === 0" class="text-center py-8">
            <SvgIcon name="document-text" :size="64" class="text-gray-400 mx-auto mb-4" />
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              {{ $t('common.noData') }}
            </h3>
            <p class="text-gray-600 dark:text-gray-400">
              تاریخچه پرداخت‌های شما پس از انجام پرداخت در اینجا نمایش داده می‌شود.
            </p>
          </div>
          <div v-else class="space-y-4">
            <UCard
              v-for="payment in paymentHistory"
              :key="payment.id"
              class="glass-card hover:shadow-md transition-shadow"
            >
              <div class="flex items-center justify-between">
                <div class="flex-1">
                  <div class="flex items-center space-x-3 rtl:space-x-reverse">
                    <div class="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                      <SvgIcon name="check-circle" :size="20" class="text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <h3 class="font-semibold text-gray-900 dark:text-white">
                        {{ payment.projectName }}
                      </h3>
                      <p class="text-sm text-gray-600 dark:text-gray-400">
                        پرداخت شده در {{ formatDate(payment.paidDate) }}
                      </p>
                    </div>
                  </div>
                </div>
                <div class="text-right">
                  <p class="text-lg font-semibold text-green-600 dark:text-green-400">
                    {{ formatAmount(payment.amount) }}
                  </p>
                  <p class="text-sm text-gray-600 dark:text-gray-400">
                    {{ payment.method }}
                  </p>
                </div>
                <div class="ml-4 rtl:ml-0 rtl:mr-4">
                  <UButton
                    variant="outline"
                    size="sm"
                    @click="downloadReceipt(payment)"
                  >
                    رسید
                  </UButton>
                </div>
              </div>
            </UCard>
          </div>
        </div>
      </template>
    </UTabs>

    <!-- Payment Modal -->
    <UModal v-model="showPaymentModal">
      <UCard class="glass-card">
        <template #header>
          <div class="flex items-center justify-between">
            <h3 class="text-lg font-semibold">{{ $t('installments.payNow') }}</h3>
            <UButton
              icon="x-mark"
              variant="ghost"
              size="sm"
              @click="showPaymentModal = false"
            />
          </div>
        </template>

        <div v-if="selectedPayment" class="space-y-4">
          <div class="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
            <h4 class="font-semibold text-gray-900 dark:text-white mb-2">
              {{ selectedPayment.projectName }}
            </h4>
            <div class="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p class="text-gray-600 dark:text-gray-400">{{ $t('installments.paymentAmount') }}</p>
                <p class="font-semibold">{{ formatAmount(selectedPayment.amount) }}</p>
              </div>
              <div>
                <p class="text-gray-600 dark:text-gray-400">{{ $t('installments.dueDate') }}</p>
                <p class="font-semibold">{{ formatDate(selectedPayment.dueDate) }}</p>
              </div>
            </div>
          </div>

          <UFormGroup :label="$t('installments.paymentMethod')" required>
            <USelect
              v-model="paymentMethod"
              :options="paymentMethods"
              :placeholder="$t('installments.selectPaymentMethod')"
            />
          </UFormGroup>

          <div class="flex justify-end space-x-3 rtl:space-x-reverse">
            <UButton
              variant="ghost"
              @click="showPaymentModal = false"
            >
              {{ $t('common.cancel') }}
            </UButton>
            <UButton
              color="blue"
              class="glass-button-primary"
              @click="processPayment"
              :loading="isProcessingPayment"
              :disabled="!paymentMethod"
            >
              {{ $t('installments.payNow') }}
            </UButton>
          </div>
        </div>
      </UCard>
    </UModal>
  </div>
</template>

<script setup lang="ts">
// Set page metadata
definePageMeta({
  middleware: 'auth'
})

// Stores
const { user } = useAuthStore()

// Reactive state
const showPaymentModal = ref(false)
const selectedPayment = ref(null)
const paymentMethod = ref('')
const isProcessingPayment = ref(false)
const processingPayment = ref(null)

// Computed properties
const currentLocale = computed(() => useNuxtApp().$i18n.locale.value)

// Mock data - in a real app, this would come from an API
const upcomingPayments = ref([
  {
    id: '1',
    projectName: 'Kish Residential Complex',
    amount: 2500000,
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    remainingBalance: 15000000,
    status: 'upcoming'
  },
  {
    id: '2',
    projectName: 'Kish Mall Commercial Center',
    amount: 1800000,
    dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
    remainingBalance: 12000000,
    status: 'upcoming'
  }
])

const overduePayments = ref([
  {
    id: '3',
    projectName: 'Kish Marina Development',
    amount: 3200000,
    dueDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    remainingBalance: 20000000,
    status: 'overdue'
  }
])

const paymentHistory = ref([
  {
    id: '4',
    projectName: 'Kish Residential Complex',
    amount: 2500000,
    paidDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    method: 'Bank Transfer',
    status: 'paid'
  },
  {
    id: '5',
    projectName: 'Kish Mall Commercial Center',
    amount: 1800000,
    paidDate: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
    method: 'Credit Card',
    status: 'paid'
  }
])

const upcomingPaymentsCount = computed(() => upcomingPayments.value.length)
const overduePaymentsCount = computed(() => overduePayments.value.length)

const totalOutstanding = computed(() => {
  const upcoming = upcomingPayments.value.reduce((sum, payment) => sum + payment.amount, 0)
  const overdue = overduePayments.value.reduce((sum, payment) => sum + payment.amount, 0)
  return upcoming + overdue
})

const tabs = [
  {
    key: 'upcoming',
    label: 'آتی',
    icon: 'calendar'
  },
  {
    key: 'overdue',
    label: 'معوق',
    icon: 'exclamation-triangle'
  },
  {
    key: 'history',
    label: 'تاریخچه',
    icon: 'document-text'
  }
]

const paymentMethods = [
  { label: 'انتقال بانکی', value: 'bank_transfer' },
  { label: 'کارت اعتباری', value: 'credit_card' },
  { label: 'کارت نقدی', value: 'debit_card' },
  { label: 'کیف پول دیجیتال', value: 'digital_wallet' }
]

// Methods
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

const handlePayment = (payment: any) => {
  selectedPayment.value = payment
  showPaymentModal.value = true
  paymentMethod.value = ''
}

const processPayment = async () => {
  if (!selectedPayment.value || !paymentMethod.value) return

  isProcessingPayment.value = true
  processingPayment.value = selectedPayment.value.id

  try {
    const installmentsStore = useInstallmentsStore()
    const result = await installmentsStore.payInstallment(selectedPayment.value.id, 'user-1')

    if (result.success) {
      // Move payment to history
      const payment = {
        ...selectedPayment.value,
        paidDate: new Date().toISOString(),
        method: paymentMethods.find(m => m.value === paymentMethod.value)?.label || paymentMethod.value,
        status: 'paid'
      }

      paymentHistory.value.unshift(payment)

      // Remove from upcoming or overdue
      if (selectedPayment.value.status === 'upcoming') {
        const index = upcomingPayments.value.findIndex(p => p.id === selectedPayment.value.id)
        if (index > -1) {
          upcomingPayments.value.splice(index, 1)
        }
      } else if (selectedPayment.value.status === 'overdue') {
        const index = overduePayments.value.findIndex(p => p.id === selectedPayment.value.id)
        if (index > -1) {
          overduePayments.value.splice(index, 1)
        }
      }

      const toast = useToast()
      toast.add({
        title: 'پرداخت موفق',
        description: `پرداخت ${formatAmount(payment.amount)} با موفقیت انجام شد`,
        color: 'green'
      })

      showPaymentModal.value = false
      selectedPayment.value = null
      paymentMethod.value = ''
    } else {
      throw new Error(result.error)
    }
  } catch (error) {
    const toast = useToast()
    toast.add({
      title: 'پرداخت ناموفق',
      description: 'لطفاً بعداً تلاش کنید',
      color: 'red'
    })
  } finally {
    isProcessingPayment.value = false
    processingPayment.value = null
  }
}

const downloadReceipt = (payment: any) => {
  const toast = useToast()
  toast.add({
    title: 'رسید دانلود شد',
    description: 'رسید پرداخت دانلود شد',
    color: 'blue'
  })
}

// Lifecycle
onMounted(async () => {
  // Fetch installments data
  const installmentsStore = useInstallmentsStore()
  await installmentsStore.fetchInstallments('user-1') // Use demo user ID
})
</script>
