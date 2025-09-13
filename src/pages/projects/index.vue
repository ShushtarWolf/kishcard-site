<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="space-y-8">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div>
        <h1 class="text-large-title text-gray-900 dark:text-white">
          {{ $t('projects.title') }}
        </h1>
        <p class="text-body text-gray-600 dark:text-gray-400 mt-2">
          {{ $t('projects.description') }}
        </p>
      </div>
      
      <div class="flex items-center space-x-3 rtl:space-x-reverse">
        <!-- Action Buttons -->
        <UButton
          color="primary"
          class="whitespace-nowrap font-semibold text-white shadow-lg hover:shadow-xl transition-all duration-200 touch-target"
          @click="openPaymentForm"
        >
          پرداخت عوارض
        </UButton>
        
        <UButton
          color="green"
          class="whitespace-nowrap font-semibold text-white shadow-lg hover:shadow-xl transition-all duration-200 touch-target"
          @click="fetchDiscountList"
        >
          تخفیف مسافران
        </UButton>
        
        <UButton
          color="orange"
          class="whitespace-nowrap font-semibold text-white shadow-lg hover:shadow-xl transition-all duration-200 touch-target"
          @click="openProjectModal"
        >
          ثبت پروژه
        </UButton>
        
        <!-- Filter -->
        <USelectMenu
          v-model="selectedCategory"
          :options="categoryOptions"
          :placeholder="$t('projects.filterByCategory')"
          class="w-48"
        />
        
        <!-- Sort -->
        <USelectMenu
          v-model="selectedSort"
          :options="sortOptions"
          :placeholder="$t('projects.sortBy')"
          class="w-48"
        />
      </div>
    </div>

    <!-- Stats Cards -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
      <UCard class="glass-card-ios">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400">
              {{ $t('projects.totalProjects') }}
            </p>
            <p class="text-2xl font-bold text-gray-900 dark:text-white">
              {{ projects.length }}
            </p>
          </div>
          <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
            <SvgIcon name="building-office" :size="24" class="text-blue-600 dark:text-blue-400" />
          </div>
        </div>
      </UCard>

      <UCard class="glass-card-ios">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400">
              {{ $t('projects.activeProjects') }}
            </p>
            <p class="text-2xl font-bold text-gray-900 dark:text-white">
              {{ activeProjects.length }}
            </p>
          </div>
          <div class="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
            <SvgIcon name="play" :size="24" class="text-green-600 dark:text-green-400" />
          </div>
        </div>
      </UCard>

      <UCard class="glass-card-ios">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400">
              {{ $t('projects.totalFunding') }}
            </p>
            <p class="text-2xl font-bold text-gray-900 dark:text-white">
              {{ formatAmount(totalFunding) }}
            </p>
          </div>
          <div class="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
            <SvgIcon name="currency-dollar" :size="24" class="text-purple-600 dark:text-purple-400" />
          </div>
        </div>
      </UCard>

      <UCard class="glass-card-ios">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400">
              {{ $t('projects.avgROI') }}
            </p>
            <p class="text-2xl font-bold text-gray-900 dark:text-white">
              {{ averageROI }}%
            </p>
          </div>
          <div class="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center">
            <SvgIcon name="chart-bar" :size="24" class="text-orange-600 dark:text-orange-400" />
          </div>
        </div>
      </UCard>
    </div>

    <!-- Projects Grid -->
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
        @retry="fetchProjects"
        :is-retrying="isLoading"
      />
    </div>

    <div v-else-if="filteredProjects.length === 0" class="py-12">
      <EmptyState
        type="noProjects"
        :title="$t('projects.noProjectsFound')"
        :description="$t('projects.noProjectsDescription')"
        :show-primary-action="true"
        :primary-action-text="$t('projects.browseAllProjects')"
        primary-action-icon="building-office"
        @primary-action="clearFilters"
      />
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <UCard
        v-for="project in filteredProjects"
        :key="project.id"
        class="glass-card-ios hover:shadow-lg transition-ios cursor-pointer animate-fade-in-up"
        @click="navigateTo(`/projects/${project.id}`)"
      >
        <!-- Project Icon -->
        <div class="h-48 bg-gray-200 dark:bg-gray-700 rounded-lg mb-4 relative overflow-hidden">
          <div class="w-full h-full flex items-center justify-center">
            <SvgIcon name="building-office" :size="64" class="text-gray-400" />
          </div>
          
          <!-- Status Badge -->
          <div class="absolute top-3 left-3">
            <UBadge
              :color="getStatusColor(project.status) as any"
              variant="solid"
            >
              {{ $t(`projects.${project.status}`) }}
            </UBadge>
          </div>

          <!-- NeoSanj Score -->
          <div v-if="project.neosanjScore" class="absolute top-3 right-3">
            <UBadge color="warning" variant="solid">
              <SvgIcon name="star" :size="12" class="mr-1" />
              {{ project.neosanjScore }}/10
            </UBadge>
          </div>
        </div>

        <!-- Project Info -->
        <div class="space-y-4">
          <div>
            <h3 class="text-title-2 text-gray-900 dark:text-white mb-2">
              {{ currentLocale === 'fa' ? project.title : project.titleEn }}
            </h3>
            <p class="text-caption text-gray-600 dark:text-gray-400 line-clamp-2">
              {{ currentLocale === 'fa' ? project.description : project.descriptionEn }}
            </p>
          </div>

          <!-- Project Details -->
          <div class="space-y-2">
            <div class="flex items-center justify-between text-sm">
              <span class="text-gray-600 dark:text-gray-400">{{ $t('projects.expectedROI') }}</span>
              <span class="font-semibold text-success-600 dark:text-success-400">
                {{ project.expectedROI }}%
              </span>
            </div>
            
            <div class="flex items-center justify-between text-sm">
              <span class="text-gray-600 dark:text-gray-400">{{ $t('projects.fundingProgress') }}</span>
              <span class="font-semibold text-gray-900 dark:text-white">
                {{ Math.round((project.fundingRaised / project.fundingTarget) * 100) }}%
              </span>
            </div>

            <div class="flex items-center justify-between text-sm">
              <span class="text-gray-600 dark:text-gray-400">{{ $t('projects.sukukPrice') }}</span>
              <span class="font-semibold text-gray-900 dark:text-white">
                {{ formatAmount(project.sukukPrice) }}
              </span>
            </div>
          </div>

          <!-- Progress Bar -->
          <div class="space-y-2">
            <div class="flex items-center justify-between text-sm">
              <span class="text-gray-600 dark:text-gray-400">{{ $t('projects.fundingRaised') }}</span>
              <span class="font-semibold text-gray-900 dark:text-white">
                {{ formatAmount(project.fundingRaised) }}
              </span>
            </div>
            <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div class="bg-primary-600 h-2 rounded-full transition-all duration-300"
                   :style="{ width: `${(project.fundingRaised / project.fundingTarget) * 100}%` }"></div>
            </div>
            <div class="text-xs text-gray-500 dark:text-gray-400">
              {{ formatAmount(project.fundingTarget) }} {{ $t('projects.fundingTarget') }}
            </div>
          </div>

          <!-- Action Button -->
          <UButton
            v-if="project.status === 'funding'"
            color="primary"
            class="btn-ios font-semibold text-white shadow-md hover:shadow-lg transition-ios"
            block
            @click.stop="navigateTo(`/projects/${project.id}`)"
          >
            {{ $t('projects.investNow') }}
          </UButton>
          
          <UButton
            v-else-if="project.status === 'approved'"
            color="green"
            class="btn-ios font-semibold text-white shadow-md hover:shadow-lg transition-ios"
            block
            @click.stop="navigateTo(`/projects/${project.id}`)"
          >
            {{ $t('projects.viewDetails') }}
          </UButton>
          
          <UButton
            v-else
            color="gray"
            class="btn-ios-secondary font-medium"
            block
            disabled
          >
            {{ $t(`projects.${project.status}`) }}
          </UButton>
        </div>
      </UCard>
    </div>

    <!-- Payment Form Modal -->
    <UModal v-model="showPaymentForm">
      <UCard class="glass-card-ios">
        <template #header>
          <div class="flex items-center justify-between">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white">
              پرداخت عوارض
            </h3>
            <UButton
              color="neutral"
              variant="ghost"
              icon="i-heroicons-x-mark-20-solid"
              @click="showPaymentForm = false"
            />
          </div>
        </template>

        <div class="space-y-4">
          <UFormGroup label="نوع عوارض" required>
            <USelectMenu
              v-model="paymentForm.type"
              :options="paymentTypes"
              placeholder="انتخاب نوع عوارض"
            />
          </UFormGroup>

          <UFormGroup label="مبلغ (ریال)" required>
            <UInput
              v-model="paymentForm.amount"
              type="number"
              placeholder="مبلغ عوارض را وارد کنید"
            />
          </UFormGroup>

          <UFormGroup label="توضیحات">
            <UTextarea
              v-model="paymentForm.description"
              placeholder="توضیحات اضافی (اختیاری)"
            />
          </UFormGroup>
        </div>

        <template #footer>
          <div class="flex justify-end space-x-3 rtl:space-x-reverse">
            <UButton
              color="neutral"
              variant="outline"
              @click="showPaymentForm = false"
            >
              لغو
            </UButton>
            <UButton
              color="primary"
              class="font-semibold text-white shadow-md hover:shadow-lg transition-ios"
              :loading="isSubmittingPayment"
              @click="submitPayment"
            >
              پرداخت
            </UButton>
          </div>
        </template>
      </UCard>
    </UModal>

    <!-- Discount List Modal -->
    <UModal v-model="showDiscountList">
      <UCard class="glass-card-ios">
        <template #header>
          <div class="flex items-center justify-between">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white">
              تخفیف مسافران
            </h3>
            <UButton
              color="neutral"
              variant="ghost"
              icon="i-heroicons-x-mark-20-solid"
              @click="showDiscountList = false"
            />
          </div>
        </template>

        <div v-if="isLoadingDiscounts" class="text-center py-8">
          <LoadingSpinner size="lg" text="Loading discounts..." />
        </div>

        <div v-else-if="discounts.length === 0" class="text-center py-8">
          <SvgIcon name="gift" :size="48" class="text-gray-400 mx-auto mb-4" />
          <p class="text-gray-600 dark:text-gray-400">تخفیفی موجود نیست</p>
        </div>

        <div v-else class="space-y-4">
          <UCard
            v-for="discount in discounts"
            :key="discount.id"
            class="glass-card-ios hover:shadow-md transition-shadow"
          >
            <div class="flex items-center justify-between">
              <div>
                <h4 class="font-semibold text-gray-900 dark:text-white">
                  {{ discount.title }}
                </h4>
                <p class="text-sm text-gray-600 dark:text-gray-400">
                  {{ discount.description }}
                </p>
                <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  معتبر تا: {{ formatDate(discount.validUntil) }}
                </p>
              </div>
              <div class="text-right">
                <p class="text-lg font-bold text-success-600 dark:text-success-400">
                  {{ discount.discount }}%
                </p>
                <UButton
                  size="sm"
                  color="green"
                  class="font-semibold text-white shadow-md hover:shadow-lg transition-ios"
                  @click="claimDiscount(discount.id)"
                >
                  دریافت
                </UButton>
              </div>
            </div>
          </UCard>
        </div>
      </UCard>
    </UModal>

    <!-- Project Registration Modal -->
    <UModal v-model="showProjectModal">
      <UCard class="glass-card-ios">
        <template #header>
          <div class="flex items-center justify-between">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white">
              ثبت پروژه جدید
            </h3>
            <UButton
              color="neutral"
              variant="ghost"
              icon="i-heroicons-x-mark-20-solid"
              @click="showProjectModal = false"
            />
          </div>
        </template>

        <div class="space-y-4">
          <UFormGroup label="عنوان پروژه" required>
            <UInput
              v-model="projectForm.title"
              placeholder="عنوان پروژه را وارد کنید"
            />
          </UFormGroup>

          <UFormGroup label="توضیحات" required>
            <UTextarea
              v-model="projectForm.description"
              placeholder="توضیحات پروژه را وارد کنید"
            />
          </UFormGroup>

          <UFormGroup label="دسته‌بندی" required>
            <USelectMenu
              v-model="projectForm.category"
              :options="projectCategories"
              placeholder="انتخاب دسته‌بندی"
            />
          </UFormGroup>

          <UFormGroup label="مبلغ هدف (ریال)" required>
            <UInput
              v-model="projectForm.fundingTarget"
              type="number"
              placeholder="مبلغ هدف تأمین مالی"
            />
          </UFormGroup>

          <UFormGroup label="بازده مورد انتظار (%)" required>
            <UInput
              v-model="projectForm.expectedROI"
              type="number"
              placeholder="بازده مورد انتظار"
            />
          </UFormGroup>

          <UFormGroup label="مدت پروژه (ماه)" required>
            <UInput
              v-model="projectForm.duration"
              type="number"
              placeholder="مدت پروژه به ماه"
            />
          </UFormGroup>

          <UFormGroup label="موقعیت مکانی" required>
            <UInput
              v-model="projectForm.location"
              placeholder="موقعیت مکانی پروژه"
            />
          </UFormGroup>
        </div>

        <template #footer>
          <div class="flex justify-end space-x-3 rtl:space-x-reverse">
            <UButton
              color="neutral"
              variant="outline"
              @click="showProjectModal = false"
            >
              لغو
            </UButton>
            <UButton
              color="primary"
              class="font-semibold text-white shadow-md hover:shadow-lg transition-ios"
              :loading="isSubmittingProject"
              @click="submitProject"
            >
              ثبت پروژه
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

// Stores
const { projects, fetchProjects, isLoading, error } = useProjectsStore()

// API
import { operationsApi } from '~/utils/api'

// Reactive state
const selectedCategory = ref('all')
const selectedSort = ref('newest')

// Modal states
const showPaymentForm = ref(false)
const showDiscountList = ref(false)
const showProjectModal = ref(false)

// Loading states
const isSubmittingPayment = ref(false)
const isSubmittingProject = ref(false)
const isLoadingDiscounts = ref(false)

// Payment form
const paymentForm = ref({
  type: '',
  amount: '',
  description: ''
})

// Project form
const projectForm = ref({
  title: '',
  description: '',
  category: '',
  fundingTarget: '',
  expectedROI: '',
  duration: '',
  location: ''
})

// Discounts data
const discounts = ref<any[]>([])

// Computed properties
const currentLocale = computed(() => useNuxtApp().$i18n.locale.value)

const categoryOptions = computed(() => [
  { label: $t('projects.allCategories'), value: 'all' },
  { label: $t('projects.residential'), value: 'residential' },
  { label: $t('projects.commercial'), value: 'commercial' },
  { label: $t('projects.infrastructure'), value: 'infrastructure' },
  { label: $t('projects.tourism'), value: 'tourism' }
])

const sortOptions = computed(() => [
  { label: $t('projects.newestFirst'), value: 'newest' },
  { label: $t('projects.highestROI'), value: 'roi' },
  { label: $t('projects.mostFunded'), value: 'funded' },
  { label: $t('projects.neosanjScore'), value: 'neosanj' }
])

const paymentTypes = computed(() => [
  { label: 'عوارض شهری', value: 'city' },
  { label: 'عوارض ترافیکی', value: 'traffic' },
  { label: 'عوارض محیط زیست', value: 'environment' },
  { label: 'عوارض ساخت و ساز', value: 'construction' }
])

const projectCategories = computed(() => [
  { label: $t('projects.residential'), value: 'residential' },
  { label: $t('projects.commercial'), value: 'commercial' },
  { label: $t('projects.infrastructure'), value: 'infrastructure' },
  { label: $t('projects.tourism'), value: 'tourism' }
])

const activeProjects = computed(() => projects.filter(p => p.status === 'funding'))

const totalFunding = computed(() => 
  projects.reduce((sum, p) => sum + p.fundingRaised, 0)
)

const averageROI = computed(() => {
  if (projects.length === 0) return 0
  const totalROI = projects.reduce((sum, p) => sum + p.expectedROI, 0)
  return Math.round(totalROI / projects.length)
})

const filteredProjects = computed(() => {
  let filtered = [...projects]

  // Filter by category
  if (selectedCategory.value !== 'all') {
    filtered = filtered.filter(p => p.category === selectedCategory.value)
  }

  // Sort
  switch (selectedSort.value) {
    case 'newest':
      filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      break
    case 'roi':
      filtered.sort((a, b) => b.expectedROI - a.expectedROI)
      break
    case 'funded':
      filtered.sort((a, b) => (b.fundingRaised / b.fundingTarget) - (a.fundingRaised / a.fundingTarget))
      break
    case 'neosanj':
      filtered.sort((a, b) => (b.neosanjScore || 0) - (a.neosanjScore || 0))
      break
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

const getStatusColor = (status: string): string => {
  const colors: Record<string, string> = {
    draft: 'gray',
    pending: 'yellow',
    approved: 'green',
    funding: 'blue',
    completed: 'green',
    rejected: 'red'
  }
  return colors[status] || 'gray'
}

// Button behavior methods
const openPaymentForm = () => {
  showPaymentForm.value = true
}

const openProjectModal = () => {
  showProjectModal.value = true
}

const clearFilters = () => {
  selectedCategory.value = null
  selectedSort.value = 'newest'
}

const fetchDiscountList = async () => {
  showDiscountList.value = true
  isLoadingDiscounts.value = true
  
  try {
    const response = await operationsApi.fetchDiscounts()
    if (response.success) {
      discounts.value = response.data
    } else {
      console.error('Error fetching discounts:', response.error)
      alert('خطا در دریافت لیست تخفیف‌ها')
    }
  } catch (error) {
    console.error('Error fetching discounts:', error)
    alert('خطا در دریافت لیست تخفیف‌ها')
  } finally {
    isLoadingDiscounts.value = false
  }
}

const submitPayment = async () => {
  if (!paymentForm.value.type || !paymentForm.value.amount) {
    return
  }
  
  isSubmittingPayment.value = true
  
  try {
    const paymentData = {
      type: paymentForm.value.type,
      amount: parseFloat(paymentForm.value.amount),
      description: paymentForm.value.description,
      userId: 'current-user-id', // This would come from auth store
      date: new Date().toISOString()
    }
    
    const response = await operationsApi.submitPayment(paymentData)
    
    if (response.success) {
      
      // Reset form and close modal
      paymentForm.value = {
        type: '',
        amount: '',
        description: ''
      }
      showPaymentForm.value = false
      
      // Show success message
      alert('پرداخت با موفقیت انجام شد!')
    } else {
      console.error('Payment submission error:', response.error)
      alert('خطا در پردازش پرداخت. لطفاً مجدداً تلاش کنید.')
    }
    
  } catch (error) {
    console.error('Payment submission error:', error)
    alert('خطا در پردازش پرداخت. لطفاً مجدداً تلاش کنید.')
  } finally {
    isSubmittingPayment.value = false
  }
}

const submitProject = async () => {
  if (!projectForm.value.title || !projectForm.value.description || !projectForm.value.category) {
    return
  }
  
  isSubmittingProject.value = true
  
  try {
    const projectData = {
      title: projectForm.value.title,
      description: projectForm.value.description,
      category: projectForm.value.category,
      fundingTarget: parseFloat(projectForm.value.fundingTarget) || 0,
      expectedROI: parseFloat(projectForm.value.expectedROI) || 0,
      duration: parseInt(projectForm.value.duration) || 0,
      location: projectForm.value.location,
      status: 'pending',
      createdAt: new Date().toISOString()
    }
    
    const response = await operationsApi.submitProject(projectData)
    
    if (response.success) {
      
      // Reset form and close modal
      projectForm.value = {
        title: '',
        description: '',
        category: '',
        fundingTarget: '',
        expectedROI: '',
        duration: '',
        location: ''
      }
      showProjectModal.value = false
      
      // Show success message
      alert('پروژه با موفقیت ثبت شد و در انتظار بررسی است!')
    } else {
      console.error('Project submission error:', response.error)
      alert('خطا در ثبت پروژه. لطفاً مجدداً تلاش کنید.')
    }
    
  } catch (error) {
    console.error('Project submission error:', error)
    alert('خطا در ثبت پروژه. لطفاً مجدداً تلاش کنید.')
  } finally {
    isSubmittingProject.value = false
  }
}

const claimDiscount = async (discountId: string) => {
  try {
    const response = await operationsApi.claimDiscount(discountId, 'current-user-id')
    
    if (response.success) {
      alert('کوپن تخفیف با موفقیت دریافت شد!')
    } else {
      console.error('Error claiming discount:', response.error)
      alert('خطا در دریافت کوپن. لطفاً مجدداً تلاش کنید.')
    }
    
  } catch (error) {
    console.error('Error claiming discount:', error)
    alert('خطا در دریافت کوپن. لطفاً مجدداً تلاش کنید.')
  }
}

const formatDate = (dateString: string): string => {
  const date = new Date(dateString)
  return date.toLocaleDateString('fa-IR')
}

// Lifecycle
onMounted(async () => {
  // Fetch projects data
  const projectsStore = useProjectsStore()
  await projectsStore.fetchProjects()
})
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
