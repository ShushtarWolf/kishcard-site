<template>
  <div class="space-y-8">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div>
        <h1 class="text-3xl font-bold text-gray-900 dark:text-white">
          {{ $t('jobs.title') }}
        </h1>
        <p class="text-gray-600 dark:text-gray-400 mt-2">
          {{ $t('jobs.findEmployment') }}
        </p>
      </div>
      
      <UButton
        color="blue"
        class="glass-button-primary"
        @click="showPostJobModal = true"
      >
        <SvgIcon name="plus" :size="16" class="mr-2" />
        {{ $t('jobs.postJob') }}
      </UButton>
    </div>

    <!-- Search and Filters -->
    <UCard class="glass-card">
      <div class="flex flex-col md:flex-row gap-4">
        <UInput
          v-model="searchQuery"
          :placeholder="$t('jobs.searchJobs')"
          icon="magnifying-glass"
          class="flex-1"
        />
        
        <USelectMenu
          v-model="selectedCategory"
          :options="categoryOptions"
          :placeholder="$t('jobs.allCategories')"
          class="w-48"
        />
        
        <USelectMenu
          v-model="selectedType"
          :options="employmentTypeOptions"
          :placeholder="$t('jobs.allTypes')"
          class="w-48"
        />
      </div>
    </UCard>

    <!-- Job Listings -->
    <div v-if="isLoading" class="space-y-6">
      <UCard v-for="i in 5" :key="i" class="glass-card animate-pulse">
        <div class="p-6">
          <div class="flex items-start space-x-4 rtl:space-x-reverse">
            <div class="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
            <div class="flex-1 space-y-3">
              <div class="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
              <div class="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
              <div class="h-4 bg-gray-200 dark:bg-gray-700 rounded w-2/3"></div>
            </div>
          </div>
        </div>
      </UCard>
    </div>

    <div v-else-if="filteredJobs.length === 0" class="text-center py-12">
      <SvgIcon name="briefcase" :size="64" class="text-gray-400 mx-auto mb-4" />
      <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">
        {{ $t('jobs.noJobsFound') }}
      </h3>
      <p class="text-gray-600 dark:text-gray-400">
        {{ $t('jobs.noJobsDescription') }}
      </p>
    </div>

    <div v-else class="space-y-6">
      <UCard
        v-for="job in filteredJobs"
        :key="job.id"
        class="glass-card hover:shadow-lg transition-shadow cursor-pointer"
        @click="showJobDetails(job)"
      >
        <div class="p-6">
          <div class="flex items-start justify-between">
            <div class="flex items-start space-x-4 rtl:space-x-reverse flex-1">
              <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                <SvgIcon name="briefcase" :size="24" class="text-blue-600 dark:text-blue-400" />
              </div>
              
              <div class="flex-1">
                <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {{ currentLocale === 'fa' ? job.title : job.titleEn }}
                </h3>
                
                <div class="flex items-center space-x-4 rtl:space-x-reverse text-sm text-gray-600 dark:text-gray-400 mb-3">
                  <div class="flex items-center space-x-1 rtl:space-x-reverse">
                    <SvgIcon name="building-office" :size="16" />
                    <span>{{ currentLocale === 'fa' ? job.company : job.companyEn }}</span>
                  </div>
                  
                  <div class="flex items-center space-x-1 rtl:space-x-reverse">
                    <SvgIcon name="map-pin" :size="16" />
                    <span>{{ currentLocale === 'fa' ? job.location : job.locationEn }}</span>
                  </div>
                  
                  <div class="flex items-center space-x-1 rtl:space-x-reverse">
                    <SvgIcon name="currency-dollar" :size="16" />
                    <span>{{ formatSalary(job.salary) }}</span>
                  </div>
                </div>
                
                <p class="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                  {{ currentLocale === 'fa' ? job.description : job.descriptionEn }}
                </p>
                
                <div class="flex items-center space-x-2 rtl:space-x-reverse">
                  <UBadge
                    :color="getCategoryColor(job.category)"
                    variant="soft"
                    size="sm"
                  >
                    {{ job.category }}
                  </UBadge>
                  
                  <UBadge
                    :color="getTypeColor(job.employmentType)"
                    variant="soft"
                    size="sm"
                  >
                    {{ $t(`jobs.${job.employmentType}`) }}
                  </UBadge>
                </div>
              </div>
            </div>
            
            <div class="text-right">
              <p class="text-sm text-gray-500 dark:text-gray-400 mb-2">
                منتشر شده {{ formatDate(job.postedAt) }}
              </p>
              <UButton
                color="blue"
                class="glass-button-primary"
                size="sm"
                @click.stop="applyForJob(job)"
              >
                {{ $t('jobs.applyNow') }}
              </UButton>
            </div>
          </div>
        </div>
      </UCard>
    </div>

    <!-- Job Details Modal -->
    <UModal v-model="showJobDetailsModal">
      <UCard v-if="selectedJob" class="glass-card">
        <template #header>
          <div class="flex items-center justify-between">
            <h3 class="text-lg font-semibold">
              {{ currentLocale === 'fa' ? selectedJob.title : selectedJob.titleEn }}
            </h3>
            <UButton
              icon="x-mark"
              variant="ghost"
              size="sm"
              @click="showJobDetailsModal = false"
            />
          </div>
        </template>

        <div class="space-y-6">
          <!-- Job Info -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 class="font-semibold text-gray-900 dark:text-white mb-2">شرکت</h4>
              <p class="text-gray-600 dark:text-gray-400">
                {{ currentLocale === 'fa' ? selectedJob.company : selectedJob.companyEn }}
              </p>
            </div>
            
            <div>
              <h4 class="font-semibold text-gray-900 dark:text-white mb-2">موقعیت مکانی</h4>
              <p class="text-gray-600 dark:text-gray-400">
                {{ currentLocale === 'fa' ? selectedJob.location : selectedJob.locationEn }}
              </p>
            </div>
            
            <div>
              <h4 class="font-semibold text-gray-900 dark:text-white mb-2">حقوق</h4>
              <p class="text-gray-600 dark:text-gray-400">
                {{ formatSalary(selectedJob.salary) }}
              </p>
            </div>
            
            <div>
              <h4 class="font-semibold text-gray-900 dark:text-white mb-2">نوع استخدام</h4>
              <p class="text-gray-600 dark:text-gray-400">
                {{ $t(`jobs.${selectedJob.employmentType}`) }}
              </p>
            </div>
          </div>

          <!-- Description -->
          <div>
            <h4 class="font-semibold text-gray-900 dark:text-white mb-2">توضیحات</h4>
            <p class="text-gray-600 dark:text-gray-400">
              {{ currentLocale === 'fa' ? selectedJob.description : selectedJob.descriptionEn }}
            </p>
          </div>

          <!-- Requirements -->
          <div>
            <h4 class="font-semibold text-gray-900 dark:text-white mb-2">الزامات</h4>
            <ul class="list-disc list-inside space-y-1 text-gray-600 dark:text-gray-400">
              <li
                v-for="requirement in (currentLocale === 'fa' ? selectedJob.requirements : selectedJob.requirementsEn)"
                :key="requirement"
              >
                {{ requirement }}
              </li>
            </ul>
          </div>

          <!-- Benefits -->
          <div>
            <h4 class="font-semibold text-gray-900 dark:text-white mb-2">مزایا</h4>
            <ul class="list-disc list-inside space-y-1 text-gray-600 dark:text-gray-400">
              <li
                v-for="benefit in (currentLocale === 'fa' ? selectedJob.benefits : selectedJob.benefitsEn)"
                :key="benefit"
              >
                {{ benefit }}
              </li>
            </ul>
          </div>
        </div>

        <template #footer>
          <div class="flex justify-end space-x-2 rtl:space-x-reverse">
            <UButton
              variant="ghost"
              @click="showJobDetailsModal = false"
            >
              {{ $t('common.close') }}
            </UButton>
            <UButton
              color="blue"
              class="glass-button-primary"
              @click="applyForJob(selectedJob)"
            >
              {{ $t('jobs.applyNow') }}
            </UButton>
          </div>
        </template>
      </UCard>
    </UModal>

    <!-- Post Job Modal -->
    <UModal v-model="showPostJobModal">
      <UCard class="glass-card">
        <template #header>
          <h3 class="text-lg font-semibold">{{ $t('jobs.postJob') }}</h3>
        </template>

        <UForm @submit="handlePostJob" class="space-y-4">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <UFormGroup :label="$t('jobs.jobTitle')" required>
              <UInput
                v-model="newJob.title"
                :placeholder="$t('jobs.jobTitle')"
              />
            </UFormGroup>

            <UFormGroup :label="$t('jobs.company')" required>
              <UInput
                v-model="newJob.company"
                :placeholder="$t('jobs.company')"
              />
            </UFormGroup>
          </div>

          <UFormGroup :label="$t('jobs.location')" required>
            <UInput
              v-model="newJob.location"
              :placeholder="$t('jobs.location')"
            />
          </UFormGroup>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <UFormGroup :label="$t('jobs.salary')" required>
              <UInput
                v-model="newJob.salary"
                :placeholder="'10,000,000 - 15,000,000'"
              />
            </UFormGroup>

            <UFormGroup :label="$t('jobs.employmentType')" required>
              <USelectMenu
                v-model="newJob.employmentType"
                :options="employmentTypeOptions"
                :placeholder="$t('jobs.selectType')"
              />
            </UFormGroup>
          </div>

          <UFormGroup :label="$t('jobs.description')" required>
            <UTextarea
              v-model="newJob.description"
              :placeholder="$t('jobs.jobDescription')"
              rows="4"
            />
          </UFormGroup>
        </UForm>

        <template #footer>
          <div class="flex justify-end space-x-2 rtl:space-x-reverse">
            <UButton
              variant="ghost"
              @click="showPostJobModal = false"
            >
              {{ $t('common.cancel') }}
            </UButton>
            <UButton
              @click="handlePostJob"
              :loading="isPostingJob"
            >
              {{ $t('jobs.postJob') }}
            </UButton>
          </div>
        </template>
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
  title: 'فرصت‌های شغلی - نئومسکن',
  meta: [
    { name: 'description', content: 'جستجو و ثبت آگهی‌های شغلی در کیش' }
  ]
})

// Reactive state
const isLoading = ref(false)
const showJobDetailsModal = ref(false)
const showPostJobModal = ref(false)
const isPostingJob = ref(false)
const selectedJob = ref(null)
const searchQuery = ref('')
const selectedCategory = ref('all')
const selectedType = ref('all')

const newJob = reactive({
  title: '',
  company: '',
  location: '',
  salary: '',
  employmentType: '',
  description: ''
})

// Mock data
const jobs = ref([
  {
    id: 'job-1',
    title: 'مدیر فروش',
    titleEn: 'Sales Manager',
    company: 'شرکت توسعه کیش',
    companyEn: 'Kish Development Company',
    location: 'جزیره کیش',
    locationEn: 'Kish Island',
    category: 'sales',
    employmentType: 'fullTime',
    salary: '15000000-20000000',
    description: 'مدیریت تیم فروش و توسعه بازار در جزیره کیش',
    descriptionEn: 'Manage sales team and market development on Kish Island',
    requirements: [
      'حداقل 5 سال تجربه در فروش',
      'مدرک کارشناسی یا بالاتر',
      'تسلط به زبان انگلیسی',
      'تجربه کار در منطقه آزاد'
    ],
    requirementsEn: [
      'Minimum 5 years sales experience',
      'Bachelor\'s degree or higher',
      'English proficiency',
      'Free zone work experience'
    ],
    benefits: [
      'حقوق رقابتی',
      'بیمه تکمیلی',
      'پاداش عملکرد',
      'امکانات تفریحی'
    ],
    benefitsEn: [
      'Competitive salary',
      'Health insurance',
      'Performance bonus',
      'Recreational facilities'
    ],
    isActive: true,
    postedAt: '2024-02-15',
    expiresAt: '2024-03-15'
  },
  {
    id: 'job-2',
    title: 'مهندس نرم‌افزار',
    titleEn: 'Software Engineer',
    company: 'شرکت فناوری کیش',
    companyEn: 'Kish Technology Company',
    location: 'جزیره کیش',
    locationEn: 'Kish Island',
    category: 'technology',
    employmentType: 'fullTime',
    salary: '20000000-30000000',
    description: 'توسعه و نگهداری سیستم‌های نرم‌افزاری',
    descriptionEn: 'Develop and maintain software systems',
    requirements: [
      'تسلط به JavaScript و Vue.js',
      'تجربه کار با Nuxt.js',
      'آشنایی با پایگاه داده',
      'مدرک کارشناسی کامپیوتر'
    ],
    requirementsEn: [
      'Proficiency in JavaScript and Vue.js',
      'Experience with Nuxt.js',
      'Database knowledge',
      'Computer Science degree'
    ],
    benefits: [
      'حقوق رقابتی',
      'بیمه تکمیلی',
      'امکانات کار از راه دور',
      'فرصت رشد'
    ],
    benefitsEn: [
      'Competitive salary',
      'Health insurance',
      'Remote work options',
      'Growth opportunities'
    ],
    isActive: true,
    postedAt: '2024-02-10',
    expiresAt: '2024-03-10'
  }
])

const categoryOptions = computed(() => [
  { label: $t('jobs.allCategories'), value: 'all' },
  { label: $t('jobs.sales'), value: 'sales' },
  { label: $t('jobs.technology'), value: 'technology' },
  { label: $t('jobs.hospitality'), value: 'hospitality' },
  { label: $t('jobs.transport'), value: 'transport' }
])

const employmentTypeOptions = computed(() => [
  { label: $t('jobs.allTypes'), value: 'all' },
  { label: $t('jobs.fullTime'), value: 'fullTime' },
  { label: $t('jobs.partTime'), value: 'partTime' },
  { label: $t('jobs.contract'), value: 'contract' },
  { label: $t('jobs.internship'), value: 'internship' }
])

// Computed properties
const currentLocale = computed(() => useNuxtApp().$i18n.locale.value)

const filteredJobs = computed(() => {
  let filtered = [...jobs.value]

  // Filter by search query
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(job => 
      job.title.toLowerCase().includes(query) ||
      job.titleEn.toLowerCase().includes(query) ||
      job.company.toLowerCase().includes(query) ||
      job.companyEn.toLowerCase().includes(query)
    )
  }

  // Filter by category
  if (selectedCategory.value !== 'all') {
    filtered = filtered.filter(job => job.category === selectedCategory.value)
  }

  // Filter by employment type
  if (selectedType.value !== 'all') {
    filtered = filtered.filter(job => job.employmentType === selectedType.value)
  }

  return filtered
})

// Utility functions
const formatSalary = (salary: string): string => {
  return `${salary} ریال`
}

const formatDate = (dateString: string): string => {
  return new Intl.DateTimeFormat(currentLocale.value === 'fa' ? 'fa-IR' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  }).format(new Date(dateString))
}

const getCategoryColor = (category: string): string => {
  const colors = {
    sales: 'blue',
    technology: 'green',
    hospitality: 'purple',
    transport: 'orange'
  }
  return colors[category] || 'gray'
}

const getTypeColor = (type: string): string => {
  const colors = {
    fullTime: 'green',
    partTime: 'blue',
    contract: 'orange',
    internship: 'purple'
  }
  return colors[type] || 'gray'
}

// Methods
const showJobDetails = (job: any) => {
  selectedJob.value = job
  showJobDetailsModal.value = true
}

const applyForJob = async (job: any) => {
  const toast = useToast()
  toast.add({
    title: 'درخواست ارسال شد',
    description: `درخواست شما برای ${currentLocale.value === 'fa' ? job.title : job.titleEn} ارسال شد`,
    color: 'green'
  })

  showJobDetailsModal.value = false
}

const handlePostJob = async () => {
  isPostingJob.value = true

  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    const job = {
      id: Date.now().toString(),
      title: newJob.title,
      titleEn: newJob.title,
      company: newJob.company,
      companyEn: newJob.company,
      location: newJob.location,
      locationEn: newJob.location,
      category: 'general',
      employmentType: newJob.employmentType,
      salary: newJob.salary,
      description: newJob.description,
      descriptionEn: newJob.description,
      requirements: [],
      requirementsEn: [],
      benefits: [],
      benefitsEn: [],
      isActive: true,
      postedAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
    }

    jobs.value.unshift(job)

    const toast = useToast()
    toast.add({
      title: 'آگهی منتشر شد',
      description: 'آگهی شغلی شما با موفقیت منتشر شد',
      color: 'green'
    })

    showPostJobModal.value = false
    
    // Reset form
    Object.keys(newJob).forEach(key => {
      newJob[key] = ''
    })
  } catch (error) {
    const toast = useToast()
    toast.add({
      title: $t('auth.failedToPostJob'),
      description: $t('common.pleaseTryAgainLater'),
      color: 'red'
    })
  } finally {
    isPostingJob.value = false
  }
}

// Lifecycle
onMounted(async () => {
  // Fetch jobs data
  const jobsStore = useJobsStore()
  await jobsStore.fetchJobs()
})
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
