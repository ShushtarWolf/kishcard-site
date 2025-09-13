<template>
  <div v-if="project" class="space-y-8">
    <!-- Project Header -->
    <div class="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-sm">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Project Icon -->
        <div class="lg:col-span-1">
          <div class="aspect-square bg-gray-200 dark:bg-gray-700 rounded-xl overflow-hidden">
            <div class="w-full h-full flex items-center justify-center">
              <SvgIcon name="building-office" :size="96" class="text-gray-400" />
            </div>
          </div>
        </div>

        <!-- Project Info -->
        <div class="lg:col-span-2 space-y-6">
          <div>
            <div class="flex items-center space-x-3 rtl:space-x-reverse mb-4">
              <UBadge
                :color="getStatusColor(project.status)"
                variant="solid"
                size="lg"
              >
                {{ $t(`projects.${project.status}`) }}
              </UBadge>
              <UBadge
                v-if="project.neosanjScore"
                color="yellow"
                variant="solid"
                size="lg"
              >
                <SvgIcon name="star" :size="16" class="mr-1" />
                {{ project.neosanjScore }}/10
              </UBadge>
            </div>

            <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              {{ currentLocale === 'fa' ? project.title : project.titleEn }}
            </h1>
            
            <p class="text-lg text-gray-600 dark:text-gray-400 mb-6">
              {{ currentLocale === 'fa' ? project.description : project.descriptionEn }}
            </p>

            <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div class="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <p class="text-sm text-gray-600 dark:text-gray-400">{{ $t('projects.expectedROI') }}</p>
                <p class="text-2xl font-bold text-green-600 dark:text-green-400">
                  {{ project.expectedROI }}%
                </p>
              </div>
              
              <div class="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <p class="text-sm text-gray-600 dark:text-gray-400">{{ $t('projects.duration') }}</p>
                <p class="text-2xl font-bold text-gray-900 dark:text-white">
                  {{ project.duration }}m
                </p>
              </div>
              
              <div class="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <p class="text-sm text-gray-600 dark:text-gray-400">{{ $t('projects.riskLevel') }}</p>
                <p class="text-2xl font-bold"
                   :class="getRiskColor(project.riskLevel)">
                  {{ project.riskLevel }}
                </p>
              </div>
              
              <div class="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <p class="text-sm text-gray-600 dark:text-gray-400">{{ $t('projects.contractType') }}</p>
                <p class="text-lg font-bold text-gray-900 dark:text-white">
                  {{ project.contractType }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Funding Progress -->
    <UCard class="glass-card">
      <template #header>
        <h2 class="text-xl font-semibold">{{ $t('projects.fundingProgress') }}</h2>
      </template>

      <div class="space-y-6">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="text-center">
            <p class="text-sm text-gray-600 dark:text-gray-400 mb-2">{{ $t('projects.fundingTarget') }}</p>
            <p class="text-2xl font-bold text-gray-900 dark:text-white">
              {{ formatAmount(project.fundingTarget) }}
            </p>
          </div>
          
          <div class="text-center">
            <p class="text-sm text-gray-600 dark:text-gray-400 mb-2">{{ $t('projects.fundingRaised') }}</p>
            <p class="text-2xl font-bold text-blue-600 dark:text-blue-400">
              {{ formatAmount(project.fundingRaised) }}
            </p>
          </div>
          
          <div class="text-center">
            <p class="text-sm text-gray-600 dark:text-gray-400 mb-2">{{ $t('projects.availableUnits') }}</p>
            <p class="text-2xl font-bold text-gray-900 dark:text-white">
              {{ project.availableUnits.toLocaleString() }}
            </p>
          </div>
        </div>

        <div class="space-y-2">
          <div class="flex items-center justify-between text-sm">
            <span class="text-gray-600 dark:text-gray-400">Progress</span>
            <span class="font-semibold text-gray-900 dark:text-white">
              {{ Math.round((project.fundingRaised / project.fundingTarget) * 100) }}%
            </span>
          </div>
          <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
            <div class="bg-blue-600 h-3 rounded-full transition-all duration-500"
                 :style="{ width: `${(project.fundingRaised / project.fundingTarget) * 100}%` }"></div>
          </div>
        </div>

        <!-- Investment Form -->
        <div v-if="project.status === 'funding' && isResident" class="border-t pt-6">
          <h3 class="text-lg font-semibold mb-4">{{ $t('projects.investNow') }}</h3>
          
          <UForm @submit="handleInvestment" class="space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <UFormGroup :label="$t('projects.investmentAmount')" required>
                <UInput
                  v-model.number="investmentAmount"
                  type="number"
                  :min="project.sukukPrice"
                  :step="project.sukukPrice"
                  :placeholder="formatAmount(project.sukukPrice)"
                />
              </UFormGroup>
              
              <UFormGroup :label="$t('projects.unitsOwned')">
                <UInput
                  :model-value="investmentUnits"
                  readonly
                  :placeholder="'0'"
                />
              </UFormGroup>
            </div>

            <div class="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
              <div class="flex items-center justify-between text-sm">
                <span class="text-gray-600 dark:text-gray-400">{{ $t('projects.expectedReturn') }}</span>
                <span class="font-semibold text-blue-600 dark:text-blue-400">
                  {{ formatAmount(expectedReturn) }}
                </span>
              </div>
            </div>

            <UButton
              type="submit"
              color="blue"
              size="lg"
              class="glass-button-primary"
              :loading="isInvesting"
              :disabled="!investmentAmount || investmentAmount < project.sukukPrice"
              block
            >
              {{ $t('projects.investNow') }}
            </UButton>
          </UForm>
        </div>
      </div>
    </UCard>

    <!-- Project Details Tabs -->
    <UTabs :items="tabs" class="w-full">
      <template #overview="{ item }">
        <div class="space-y-6">
          <!-- Project Information -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 class="text-lg font-semibold mb-4">{{ $t('projects.projectDetails') }}</h3>
              <div class="space-y-3">
                <div class="flex justify-between">
                  <span class="text-gray-600 dark:text-gray-400">{{ $t('projects.developer') }}</span>
                  <span class="font-medium">{{ currentLocale === 'fa' ? project.developer : project.developerEn }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-600 dark:text-gray-400">{{ $t('projects.location') }}</span>
                  <span class="font-medium">{{ currentLocale === 'fa' ? project.location : project.locationEn }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-600 dark:text-gray-400">{{ $t('projects.startDate') }}</span>
                  <span class="font-medium">{{ formatDate(project.startDate) }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-600 dark:text-gray-400">{{ $t('projects.endDate') }}</span>
                  <span class="font-medium">{{ formatDate(project.endDate) }}</span>
                </div>
              </div>
            </div>

            <div>
              <h3 class="text-lg font-semibold mb-4">{{ $t('projects.financialDetails') }}</h3>
              <div class="space-y-3">
                <div class="flex justify-between">
                  <span class="text-gray-600 dark:text-gray-400">{{ $t('projects.sukukPrice') }}</span>
                  <span class="font-medium">{{ formatAmount(project.sukukPrice) }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-600 dark:text-gray-400">{{ $t('projects.totalUnits') }}</span>
                  <span class="font-medium">{{ project.totalUnits.toLocaleString() }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-600 dark:text-gray-400">{{ $t('projects.contractType') }}</span>
                  <span class="font-medium">{{ project.contractType }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-600 dark:text-gray-400">{{ $t('projects.riskLevel') }}</span>
                  <span class="font-medium" :class="getRiskColor(project.riskLevel)">
                    {{ project.riskLevel }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </template>

      <template #documents="{ item }">
        <div class="space-y-4">
          <h3 class="text-lg font-semibold">{{ $t('projects.projectDocuments') }}</h3>
          <div v-if="project.documents.length === 0" class="text-center py-8 text-gray-500">
            {{ $t('common.noData') }}
          </div>
          <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div
              v-for="(doc, index) in project.documents"
              :key="index"
              class="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg"
            >
              <div class="flex items-center space-x-3 rtl:space-x-reverse">
                <SvgIcon name="document-text" :size="32" class="text-gray-400" />
                <div>
                  <p class="font-medium text-gray-900 dark:text-white">
                    Document {{ index + 1 }}
                  </p>
                  <p class="text-sm text-gray-500 dark:text-gray-400">
                    PDF Document
                  </p>
                </div>
              </div>
              <UButton
                variant="outline"
                size="sm"
                @click="downloadDocument(doc)"
              >
                {{ $t('projects.downloadDocuments') }}
              </UButton>
            </div>
          </div>
        </div>
      </template>

      <template #evaluations="{ item }">
        <div class="space-y-6">
          <div class="flex items-center justify-between">
            <h3 class="text-lg font-semibold">{{ $t('projects.expertEvaluation') }}</h3>
            <UBadge v-if="project.neosanjScore" color="yellow" variant="soft">
              {{ $t('projects.neosanjScore') }}: {{ project.neosanjScore }}/10
            </UBadge>
          </div>

          <div v-if="project.expertEvaluations.length === 0" class="text-center py-8 text-gray-500">
            {{ $t('common.noData') }}
          </div>
          <div v-else class="space-y-4">
            <div
              v-for="evaluation in project.expertEvaluations"
              :key="evaluation.id"
              class="border border-gray-200 dark:border-gray-700 rounded-lg p-6"
            >
              <div class="flex items-center justify-between mb-4">
                <div>
                  <h4 class="font-semibold text-gray-900 dark:text-white">
                    {{ evaluation.expertName }}
                  </h4>
                  <p class="text-sm text-gray-500 dark:text-gray-400">
                    {{ formatDate(evaluation.date) }}
                  </p>
                </div>
                <div class="text-right">
                  <p class="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                    {{ evaluation.overallScore }}/10
                  </p>
                </div>
              </div>

              <div class="grid grid-cols-3 gap-4 mb-4">
                <div class="text-center">
                  <p class="text-sm text-gray-600 dark:text-gray-400">Technical</p>
                  <p class="text-lg font-semibold text-gray-900 dark:text-white">
                    {{ evaluation.technicalScore }}/10
                  </p>
                </div>
                <div class="text-center">
                  <p class="text-sm text-gray-600 dark:text-gray-400">Financial</p>
                  <p class="text-lg font-semibold text-gray-900 dark:text-white">
                    {{ evaluation.financialScore }}/10
                  </p>
                </div>
                <div class="text-center">
                  <p class="text-sm text-gray-600 dark:text-gray-400">Legal</p>
                  <p class="text-lg font-semibold text-gray-900 dark:text-white">
                    {{ evaluation.legalScore }}/10
                  </p>
                </div>
              </div>

              <div class="space-y-3">
                <div>
                  <h5 class="font-medium text-gray-900 dark:text-white mb-2">Comments</h5>
                  <p class="text-gray-600 dark:text-gray-400">{{ evaluation.comments }}</p>
                </div>
                <div>
                  <h5 class="font-medium text-gray-900 dark:text-white mb-2">Recommendations</h5>
                  <p class="text-gray-600 dark:text-gray-400">{{ evaluation.recommendations }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </template>
    </UTabs>
  </div>

  <div v-else-if="isLoading" class="space-y-8">
    <div class="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-sm animate-pulse">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div class="lg:col-span-1">
          <div class="aspect-square bg-gray-200 dark:bg-gray-700 rounded-xl"></div>
        </div>
        <div class="lg:col-span-2 space-y-4">
          <div class="h-8 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
          <div class="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
          <div class="h-4 bg-gray-200 dark:bg-gray-700 rounded w-2/3"></div>
        </div>
      </div>
    </div>
  </div>

  <div v-else class="text-center py-12">
    <SvgIcon name="exclamation-triangle" :size="64" class="text-gray-400 mx-auto mb-4" />
    <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">
      Project not found
    </h3>
    <p class="text-gray-600 dark:text-gray-400 mb-6">
      The project you're looking for doesn't exist or has been removed.
    </p>
    <UButton class="glass-button-primary" @click="navigateTo('/projects')">
      {{ $t('common.back') }} to Projects
    </UButton>
  </div>
</template>

<script setup lang="ts">
// Set page metadata
definePageMeta({
  middleware: 'auth'
})

// Route params
const route = useRoute()
const projectId = route.params.id as string

// Stores
const { projects, projectById, investInProject, isLoading: isProjectsLoading } = useProjectsStore()
const { user, isResident } = useAuthStore()
const { makeInvestment } = useWalletStore()

// Reactive state
const investmentAmount = ref(0)
const isInvesting = ref(false)

// Computed properties
const currentLocale = computed(() => useNuxtApp().$i18n.locale.value)

const project = computed(() => projectById(projectId))

const isLoading = computed(() => isProjectsLoading.value)

const investmentUnits = computed(() => {
  if (!project.value || !investmentAmount.value) return 0
  return Math.floor(investmentAmount.value / project.value.sukukPrice)
})

const expectedReturn = computed(() => {
  if (!project.value || !investmentAmount.value) return 0
  return investmentAmount.value * (project.value.expectedROI / 100)
})

const tabs = [
  {
    key: 'overview',
    label: 'Overview',
    icon: 'information-circle'
  },
  {
    key: 'documents',
    label: 'Documents',
    icon: 'document-text'
  },
  {
    key: 'evaluations',
    label: 'Expert Evaluations',
    icon: 'star'
  }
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
    month: 'long',
    day: 'numeric'
  }).format(new Date(dateString))
}

const getStatusColor = (status: string): string => {
  const colors = {
    draft: 'gray',
    pending: 'yellow',
    approved: 'green',
    funding: 'blue',
    completed: 'green',
    rejected: 'red'
  }
  return colors[status] || 'gray'
}

const getRiskColor = (risk: string): string => {
  const colors = {
    low: 'text-green-600 dark:text-green-400',
    medium: 'text-yellow-600 dark:text-yellow-400',
    high: 'text-red-600 dark:text-red-400'
  }
  return colors[risk] || 'text-gray-600 dark:text-gray-400'
}

const handleInvestment = async () => {
  if (!project.value || !user.value || !investmentAmount.value) return

  isInvesting.value = true

  try {
    const projectsStore = useProjectsStore()
    const result = await projectsStore.investInProject(project.value.id, investmentUnits.value, user.value.id)

    if (result.success) {
      const toast = useToast()
      toast.add({
        title: $t('auth.investmentSuccessful'),
        description: `${$t('auth.investmentSuccessful')} - ${formatAmount(investmentAmount.value)}`,
        color: 'green'
      })

      // Reset form
      investmentAmount.value = 0
    } else {
      throw new Error(result.error)
    }
  } catch (error) {
    const toast = useToast()
    toast.add({
      title: $t('auth.investmentFailed'),
      description: error instanceof Error ? error.message : $t('auth.investmentFailed'),
      color: 'red'
    })
  } finally {
    isInvesting.value = false
  }
}

const downloadDocument = (docUrl: string) => {
  // Simulate document download
  const toast = useToast()
  toast.add({
    title: $t('auth.downloadStarted'),
    description: $t('auth.downloadStarted'),
    color: 'blue'
  })
}

// Lifecycle
onMounted(async () => {
  // Fetch projects data first
  const projectsStore = useProjectsStore()
  await projectsStore.fetchProjects()
  
  if (!project.value) {
    // Project not found, redirect to projects list
    navigateTo('/projects')
  }
})
</script>
