<template>
  <div class="space-y-8">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div>
        <h1 class="text-large-title text-gray-900 dark:text-white">
          {{ $t('coupons.title') }}
        </h1>
        <p class="text-gray-600 dark:text-gray-400 mt-2">
          کشف پیشنهادات و تخفیف‌های انحصاری جزیره کیش
        </p>
      </div>
    </div>

    <!-- Available Coupons -->
    <UCard class="glass-card-ios animate-fade-in-up">
      <template #header>
        <h2 class="text-title-2">{{ $t('coupons.availableCoupons') }}</h2>
      </template>

      <!-- Loading State -->
      <div v-if="isLoading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <LoadingSkeleton v-for="i in 6" :key="i" type="card" />
      </div>

      <!-- Error State -->
      <div v-else-if="error" class="py-12">
        <ErrorState
          :title="$t('common.somethingWentWrong')"
          :message="error"
          type="error"
          @retry="fetchCoupons"
          :is-retrying="isLoading"
        />
      </div>

      <div v-else-if="availableCoupons.length === 0" class="py-12">
        <EmptyState
          type="noCoupons"
          :title="$t('coupons.noCouponsAvailable')"
          :description="$t('coupons.noCouponsDescription')"
          :show-primary-action="true"
          :primary-action-text="$t('coupons.checkBackLater')"
          primary-action-icon="ticket"
          @primary-action="fetchCoupons"
        />
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <UCard
          v-for="coupon in availableCoupons"
          :key="coupon.id"
          class="glass-card-ios hover-lift transition-ios"
        >
          <!-- Coupon Header -->
          <div class="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4 rounded-lg mb-4">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-lg font-semibold">
                  {{ currentLocale === 'fa' ? coupon.title : coupon.titleEn }}
                </h3>
                <p class="text-blue-100 text-sm">
                  {{ currentLocale === 'fa' ? coupon.provider : coupon.providerEn }}
                </p>
              </div>
              <div class="text-right">
                <p class="text-2xl font-bold">
                  {{ coupon.discount }}%
                </p>
                <p class="text-blue-100 text-xs">
                  {{ $t('coupons.discount') }}
                </p>
              </div>
            </div>
          </div>

          <!-- Coupon Details -->
          <div class="space-y-4">
            <p class="text-gray-600 dark:text-gray-400 text-sm">
              {{ currentLocale === 'fa' ? coupon.description : coupon.descriptionEn }}
            </p>

            <div class="space-y-2">
              <div class="flex items-center justify-between text-sm">
                <span class="text-gray-600 dark:text-gray-400">{{ $t('coupons.validUntil') }}</span>
                <span class="font-medium text-gray-900 dark:text-white">
                  {{ formatDate(coupon.validUntil) }}
                </span>
              </div>
              
              <div class="flex items-center justify-between text-sm">
                <span class="text-gray-600 dark:text-gray-400">دسته‌بندی</span>
                <span class="font-medium text-gray-900 dark:text-white">
                  {{ coupon.category }}
                </span>
              </div>
              
              <div v-if="coupon.maxAmount" class="flex items-center justify-between text-sm">
                <span class="text-gray-600 dark:text-gray-400">حداکثر مبلغ</span>
                <span class="font-medium text-gray-900 dark:text-white">
                  {{ formatAmount(coupon.maxAmount) }}
                </span>
              </div>
            </div>

            <!-- Terms -->
            <div class="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
              <p class="text-xs text-gray-600 dark:text-gray-400">
                <strong>{{ $t('coupons.terms') }}:</strong>
                {{ currentLocale === 'fa' ? coupon.terms : coupon.termsEn }}
              </p>
            </div>

            <!-- Action Button -->
            <UButton
              color="blue"
              block
              class="glass-button-primary"
              @click="claimCoupon(coupon)"
              :disabled="!coupon.isActive"
            >
              {{ $t('coupons.claimCoupon') }}
            </UButton>
          </div>
        </UCard>
      </div>
    </UCard>

    <!-- My Coupons -->
    <UCard class="glass-card-ios animate-fade-in-up">
      <template #header>
        <h2 class="text-title-2">{{ $t('coupons.myCoupons') }}</h2>
      </template>

      <div v-if="myCoupons.length === 0" class="text-center py-12">
        <SvgIcon name="ticket" :size="64" class="text-gray-400 mx-auto mb-4" />
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          کوپن دریافت شده‌ای وجود ندارد
        </h3>
        <p class="text-gray-600 dark:text-gray-400">
          برای مشاهده کوپن‌ها، ابتدا کوپنی دریافت کنید.
        </p>
      </div>

      <div v-else class="space-y-4">
        <div
          v-for="coupon in myCoupons"
          :key="coupon.id"
          class="border border-gray-200 dark:border-gray-700 rounded-lg p-6"
        >
          <div class="flex items-start justify-between">
            <div class="flex-1">
              <div class="flex items-center space-x-3 rtl:space-x-reverse mb-3">
                <div class="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                  <SvgIcon name="ticket" :size="24" class="text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <h3 class="text-lg font-semibold text-gray-900 dark:text-white">
                    {{ currentLocale === 'fa' ? coupon.title : coupon.titleEn }}
                  </h3>
                  <p class="text-sm text-gray-500 dark:text-gray-400">
                    {{ $t('coupons.couponCode') }}: {{ coupon.code }}
                  </p>
                </div>
              </div>

              <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div>
                  <p class="text-sm text-gray-600 dark:text-gray-400">{{ $t('coupons.discount') }}</p>
                  <p class="font-semibold text-green-600 dark:text-green-400">
                    {{ coupon.discount }}%
                  </p>
                </div>
                <div>
                  <p class="text-sm text-gray-600 dark:text-gray-400">{{ $t('coupons.validUntil') }}</p>
                  <p class="font-semibold text-gray-900 dark:text-white">
                    {{ formatDate(coupon.validUntil) }}
                  </p>
                </div>
                <div>
                  <p class="text-sm text-gray-600 dark:text-gray-400">وضعیت</p>
                  <p class="font-semibold"
                     :class="getStatusColor(coupon.status)">
                    {{ coupon.status }}
                  </p>
                </div>
              </div>
            </div>

            <div class="text-right">
              <UBadge
                :color="getStatusColor(coupon.status)"
                variant="soft"
                size="lg"
              >
                {{ coupon.status }}
              </UBadge>
              <div class="mt-2">
                <UButton
                  v-if="coupon.status === 'active'"
                  variant="outline"
                  size="sm"
                  @click="showQRCode(coupon)"
                >
                  {{ $t('coupons.redeem') }}
                </UButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </UCard>

    <!-- QR Code Modal -->
    <UModal v-model="showQRModal">
      <UCard class="glass-card-ios">
        <template #header>
          <h3 class="text-lg font-semibold">{{ $t('coupons.redeem') }}</h3>
        </template>

        <div class="text-center py-8">
          <div class="w-48 h-48 mx-auto mb-4 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center">
            <SvgIcon name="qr-code" :size="96" class="text-gray-400" />
          </div>
          <h4 class="font-semibold text-gray-900 dark:text-white mb-2">
            {{ selectedCoupon?.title }}
          </h4>
          <p class="text-sm text-gray-600 dark:text-gray-400 mb-4">
            این کد QR را به فروشنده نشان دهید تا استفاده شود
          </p>
          <p class="text-xs text-gray-500 dark:text-gray-500">
            کد: {{ selectedCoupon?.code }}
          </p>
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

useHead({
  title: 'کوپن‌ها - نئومسکن',
  meta: [
    { name: 'description', content: 'پیشنهادها و کدهای تخفیف ویژه جزیره کیش' }
  ]
})

// Reactive state
const isLoading = ref(false)
const error = ref('')
const showQRModal = ref(false)
const selectedCoupon = ref(null)

// Mock data
const availableCoupons = ref([
  {
    id: 'coupon-1',
    title: 'تخفیف 20% رستوران‌های کیش',
    titleEn: '20% Off Kish Restaurants',
    description: 'از تخفیف 20 درصدی در تمام رستوران‌های جزیره کیش بهره‌مند شوید',
    descriptionEn: 'Enjoy 20% discount at all restaurants on Kish Island',
    discount: 20,
    discountType: 'percentage',
    maxAmount: 100000,
    validUntil: '2024-12-31',
    category: 'dining',
    provider: 'شهرداری کیش',
    providerEn: 'Kish Municipality',
    terms: 'حداقل خرید 500,000 ریال',
    termsEn: 'Minimum purchase 500,000 Rial',
    isActive: true,
    createdAt: '2024-01-01'
  },
  {
    id: 'coupon-2',
    title: 'ورودی رایگان پارک دلفین',
    titleEn: 'Free Dolphin Park Entry',
    description: 'ورودی رایگان به پارک دلفین کیش برای کیشوندان',
    descriptionEn: 'Free entry to Kish Dolphin Park for Kish residents',
    discount: 100,
    discountType: 'percentage',
    maxAmount: 500000,
    validUntil: '2024-06-30',
    category: 'attractions',
    provider: 'پارک دلفین کیش',
    providerEn: 'Kish Dolphin Park',
    terms: 'فقط برای کیشوندان',
    termsEn: 'Only for Kish residents',
    isActive: true,
    createdAt: '2024-01-15'
  },
  {
    id: 'coupon-3',
    title: 'تخفیف 15% هتل‌های کیش',
    titleEn: '15% Off Kish Hotels',
    description: 'تخفیف 15 درصدی برای اقامت در هتل‌های جزیره کیش',
    descriptionEn: '15% discount for accommodation in Kish Island hotels',
    discount: 15,
    discountType: 'percentage',
    maxAmount: 2000000,
    validUntil: '2024-08-31',
    category: 'accommodation',
    provider: 'انجمن هتلداران کیش',
    providerEn: 'Kish Hoteliers Association',
    terms: 'حداقل 2 شب اقامت',
    termsEn: 'Minimum 2 nights stay',
    isActive: true,
    createdAt: '2024-02-01'
  }
])

const myCoupons = ref([
  {
    id: 'my-coupon-1',
    title: 'تخفیف 20% رستوران‌های کیش',
    titleEn: '20% Off Kish Restaurants',
    code: 'KISH20',
    discount: 20,
    validUntil: '2024-12-31',
    status: 'active',
    claimedAt: '2024-02-01'
  },
  {
    id: 'my-coupon-2',
    title: 'ورودی رایگان پارک دلفین',
    titleEn: 'Free Dolphin Park Entry',
    code: 'DOLPHIN100',
    discount: 100,
    validUntil: '2024-06-30',
    status: 'used',
    claimedAt: '2024-01-15'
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
    active: 'text-green-600 dark:text-green-400',
    used: 'text-gray-600 dark:text-gray-400',
    expired: 'text-red-600 dark:text-red-400'
  }
  return colors[status] || 'text-gray-600 dark:text-gray-400'
}

// Methods
const fetchCoupons = async () => {
  try {
    isLoading.value = true
    error.value = ''
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    // In real app, this would fetch from API
  } catch (err) {
    error.value = 'بارگذاری کوپن‌ها ناموفق بود. لطفاً دوباره تلاش کنید.'
  } finally {
    isLoading.value = false
  }
}

const claimCoupon = async (coupon: any) => {
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    const claimedCoupon = {
      id: `my-${coupon.id}`,
      title: coupon.title,
      titleEn: coupon.titleEn,
      code: `KISH${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
      discount: coupon.discount,
      validUntil: coupon.validUntil,
      status: 'active',
      claimedAt: new Date().toISOString()
    }

    myCoupons.value.unshift(claimedCoupon)

    const toast = useToast()
    toast.add({
      title: 'کوپن دریافت شد',
      description: `شما با موفقیت کوپن تخفیف ${coupon.discount}% را دریافت کردید`,
      color: 'green'
    })
  } catch (error) {
    const toast = useToast()
    toast.add({
      title: $t('auth.failedToClaimCoupon'),
      description: $t('common.pleaseTryAgainLater'),
      color: 'red'
    })
  }
}

const showQRCode = (coupon: any) => {
  selectedCoupon.value = coupon
  showQRModal.value = true
}

// Lifecycle
onMounted(async () => {
  // Fetch coupons data
  const couponsStore = useCouponsStore()
  await couponsStore.fetchCoupons()
})
</script>
