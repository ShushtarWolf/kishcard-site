<template>
  <div :dir="currentLocale === 'fa' ? 'rtl' : 'ltr'" class="space-y-8">
    <!-- Loading State -->
    <div v-if="pending" class="space-y-6">
      <LoadingSkeleton type="card" class="w-full" />
      <LoadingSkeleton type="text" :lines="4" />
    </div>

    <!-- Content -->
    <template v-else>
      <div v-if="project" class="space-y-8">
        <!-- Header -->
        <UCard class="glass-card">
          <div class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div class="space-y-2">
              <div class="flex items-center gap-2">
                <UBadge :color="statusBadgeColor" variant="solid" size="lg">
                  {{ statusBadgeLabel }}
                </UBadge>
                <UBadge v-if="project.neosanjScore" color="yellow" variant="soft" size="lg">
                  <SvgIcon name="star" :size="16" class="mr-1 rtl:ml-1 rtl:mr-0" />
                  {{ project.neosanjScore }}/10
                </UBadge>
              </div>
              <h1 class="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                {{ currentLocale === 'fa' ? project.title : project.titleEn }}
              </h1>
              <p class="text-gray-600 dark:text-gray-400">
                {{ currentLocale === 'fa' ? project.description : project.descriptionEn }}
              </p>
            </div>
            <div class="flex flex-wrap gap-2">
              <UButton color="primary" class="glass-button-primary" @click="showApply = true">
                <template #leading>
                  <SvgIcon name="cursor-arrow-rays" :size="16" />
                </template>
                {{ $t('projects.participate') }}
              </UButton>
              <UButton variant="outline">
                <template #leading>
                  <SvgIcon name="bookmark" :size="16" />
                </template>
                {{ $t('common.save') }}
              </UButton>
            </div>
          </div>
        </UCard>

        <!-- Hero / Cover Image -->
        <div class="relative w-full overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 glass-card">
          <img
            v-if="project.images && project.images.length"
            :src="project.images[0]"
            :alt="project.title"
            class="w-full h-56 md:h-80 object-cover"
          />
          <div v-else class="w-full h-56 md:h-80 bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
            <SvgIcon name="photo" :size="48" class="text-gray-400" />
          </div>
          <div class="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
        </div>

        <!-- Main Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <!-- Left: Tabs Content -->
          <div class="lg:col-span-2 space-y-6">
            <UTabs :items="tabs" class="w-full">
              <!-- Overview Tab -->
              <template #overview>
                <div class="space-y-6">
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <UCard class="glass-card">
                      <div class="space-y-1">
                        <p class="text-sm text-gray-500">{{ $t('projects.expectedROI') }}</p>
                        <p class="text-2xl font-bold text-green-600 dark:text-green-400">{{ project.expectedROI }}%</p>
                      </div>
                    </UCard>
                    <UCard class="glass-card">
                      <div class="space-y-1">
                        <p class="text-sm text-gray-500">{{ $t('projects.duration') }}</p>
                        <p class="text-2xl font-bold">{{ project.duration }}m</p>
                      </div>
                    </UCard>
                    <UCard class="glass-card">
                      <div class="space-y-1">
                        <p class="text-sm text-gray-500">{{ $t('projects.riskLevel') }}</p>
                        <p class="text-2xl font-bold" :class="getRiskColor(project.riskLevel)">{{ project.riskLevel }}</p>
                      </div>
                    </UCard>
                    <UCard class="glass-card">
                      <div class="space-y-1">
                        <p class="text-sm text-gray-500">{{ $t('projects.contractType') }}</p>
                        <p class="text-lg font-bold">{{ project.contractType }}</p>
                      </div>
                    </UCard>
                  </div>

                  <UCard class="glass-card">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div class="space-y-3">
                        <h3 class="text-lg font-semibold">{{ $t('projects.projectDetails') }}</h3>
                        <div class="flex items-center justify-between">
                          <span class="text-gray-600 dark:text-gray-400">{{ $t('projects.developer') }}</span>
                          <span class="font-medium">{{ currentLocale === 'fa' ? project.developer : project.developerEn }}</span>
                        </div>
                        <div class="flex items-center justify-between">
                          <span class="text-gray-600 dark:text-gray-400">{{ $t('projects.location') }}</span>
                          <span class="font-medium">{{ currentLocale === 'fa' ? project.location : project.locationEn }}</span>
                        </div>
                        <div class="flex items-center justify-between">
                          <span class="text-gray-600 dark:text-gray-400">{{ $t('projects.startDate') }}</span>
                          <span class="font-medium">{{ formatDate(project.startDate) }}</span>
                        </div>
                        <div class="flex items-center justify-between">
                          <span class="text-gray-600 dark:text-gray-400">{{ $t('projects.endDate') }}</span>
                          <span class="font-medium">{{ formatDate(project.endDate) }}</span>
                        </div>
                      </div>
                      <div class="space-y-3">
                        <h3 class="text-lg font-semibold">{{ $t('projects.financialDetails') }}</h3>
                        <div class="flex items-center justify-between">
                          <span class="text-gray-600 dark:text-gray-400">{{ $t('projects.sukukPrice') }}</span>
                          <span class="font-medium">{{ formatAmount(project.sukukPrice) }}</span>
                        </div>
                        <div class="flex items-center justify-between">
                          <span class="text-gray-600 dark:text-gray-400">{{ $t('projects.totalUnits') }}</span>
                          <span class="font-medium">{{ project.totalUnits.toLocaleString() }}</span>
                        </div>
                        <div class="flex items-center justify-between">
                          <span class="text-gray-600 dark:text-gray-400">{{ $t('projects.availableUnits') }}</span>
                          <span class="font-medium">{{ project.availableUnits.toLocaleString() }}</span>
                        </div>
                      </div>
                    </div>
                  </UCard>
                </div>
              </template>

              <!-- Details Tab -->
              <template #details>
                <UCard class="glass-card">
                  <div class="prose dark:prose-invert max-w-none">
                    <h3>{{ $t('projects.projectDetails') }}</h3>
                    <p>{{ currentLocale === 'fa' ? project.description : project.descriptionEn }}</p>
                    <h4>{{ $t('projects.financialDetails') }}</h4>
                    <p>
                      {{ $t('projects.fundingTarget') }}: <strong>{{ formatAmount(project.fundingTarget) }}</strong>
                    </p>
                    <p>
                      {{ $t('projects.fundingRaised') }}: <strong>{{ formatAmount(project.fundingRaised) }}</strong>
                    </p>
                  </div>
                </UCard>
              </template>

              <!-- Documents Tab -->
              <template #documents>
                <div class="space-y-4">
                  <h3 class="text-lg font-semibold">{{ $t('projects.projectDocuments') }}</h3>
                  <div v-if="!project.documents || project.documents.length === 0" class="py-6">
                    <EmptyState :title="$t('common.noData')" :description="$t('projects.viewDocuments')" type="noData" />
                  </div>
                  <div v-else class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <UCard v-for="(doc, index) in project.documents" :key="index" class="glass-card">
                      <div class="flex items-center justify-between gap-3">
                        <div class="flex items-center gap-3">
                          <SvgIcon name="document-text" :size="28" class="text-gray-500" />
                          <div>
                            <p class="font-medium text-gray-900 dark:text-white truncate">
                              {{ getFileName(doc) }}
                            </p>
                            <p class="text-sm text-gray-500">{{ $t('projects.pdf') }}</p>
                          </div>
                        </div>
                        <UButton variant="outline" size="sm" @click="downloadDocument(doc)">
                          {{ $t('projects.downloadDocuments') }}
                        </UButton>
                      </div>
                    </UCard>
                  </div>
                </div>
              </template>

              <!-- Timeline Tab -->
              <template #timeline>
                <UCard class="glass-card">
                  <div v-if="timeline.length" class="relative">
                    <ol class="space-y-6 border-s rtl:border-e border-gray-200 dark:border-gray-700 ps-4 rtl:pe-4">
                      <li v-for="(item, i) in timeline" :key="i" class="relative">
                        <div class="absolute -start-2 rtl:-end-2 top-1.5 w-3 h-3 rounded-full bg-blue-600"></div>
                        <div class="ps-4 rtl:pe-4">
                          <h4 class="font-semibold text-gray-900 dark:text-white">{{ item.title }}</h4>
                          <p class="text-sm text-gray-500">{{ item.date }}</p>
                          <p class="text-gray-700 dark:text-gray-300 mt-1">{{ item.description }}</p>
                        </div>
                      </li>
                    </ol>
                  </div>
                  <div v-else>
                    <EmptyState :title="$t('common.noData')" :description="$t('common.pleaseTryAgainLater')" type="noData" />
                  </div>
                </UCard>
              </template>
            </UTabs>
          </div>

          <!-- Right: Sidebar -->
          <div class="space-y-4">
            <UCard class="glass-card">
              <template #header>
                <h3 class="font-semibold">{{ $t('projects.fundingProgress') }}</h3>
              </template>
              <div class="space-y-4">
                <div class="grid grid-cols-3 gap-3 text-center">
                  <div>
                    <p class="text-xs text-gray-500">{{ $t('projects.fundingTarget') }}</p>
                    <p class="font-bold">{{ formatAmount(project.fundingTarget) }}</p>
                  </div>
                  <div>
                    <p class="text-xs text-gray-500">{{ $t('projects.fundingRaised') }}</p>
                    <p class="font-bold text-blue-600 dark:text-blue-400">{{ formatAmount(project.fundingRaised) }}</p>
                  </div>
                  <div>
                    <p class="text-xs text-gray-500">{{ $t('projects.availableUnits') }}</p>
                    <p class="font-bold">{{ project.availableUnits.toLocaleString() }}</p>
                  </div>
                </div>
                <div>
                  <div class="flex items-center justify-between text-sm mb-1">
                    <span class="text-gray-600 dark:text-gray-400">%{{ progress }}</span>
                  </div>
                  <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div class="bg-blue-600 h-2 rounded-full transition-all" :style="{ width: `${progress}%` }"></div>
                  </div>
                </div>
                <UButton color="primary" block class="glass-button-primary" @click="showApply = true">
                  {{ $t('projects.participate') }}
                </UButton>
              </div>
            </UCard>
          </div>
        </div>

        <!-- Apply Modal -->
        <UModal v-model="showApply">
          <UCard>
            <template #header>
              <div class="flex items-center justify-between w-full">
                <h3 class="font-semibold">{{ $t('projects.participate') }}</h3>
                <UButton variant="ghost" icon="i-heroicons-x-mark" @click="showApply = false" />
              </div>
            </template>
            <div class="space-y-4">
              <UForm @submit.prevent="confirmApply">
                <UFormGroup :label="$t('projects.investmentAmount')">
                  <UInput v-model.number="investmentAmount" type="number" :min="project.sukukPrice" :step="project.sukukPrice" :placeholder="formatAmount(project.sukukPrice)" />
                </UFormGroup>
                <div class="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-md text-sm flex items-center justify-between">
                  <span class="text-gray-600 dark:text-gray-400">{{ $t('projects.expectedROI') }}</span>
                  <span class="font-semibold text-blue-600 dark:text-blue-400">{{ formatAmount(expectedReturn) }}</span>
                </div>
                <div class="mt-4 flex gap-2">
                  <UButton type="submit" color="primary" :disabled="!investmentAmount || investmentAmount < project.sukukPrice">{{ $t('projects.investNow') }}</UButton>
                  <UButton variant="outline" @click="showApply = false">{{ $t('common.cancel') }}</UButton>
                </div>
              </UForm>
            </div>
          </UCard>
        </UModal>
      </div>

      <!-- Not found -->
      <div v-else>
        <EmptyState :title="$t('errors.notFound')" :description="$t('common.noData')" :showPrimaryAction="true" :primaryActionText="$t('navigation.projects')" @primaryAction="navigateTo('/projects')" />
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

const route = useRoute()
const { t, locale } = useI18n()
const currentLocale = computed(() => locale.value)
const projectId = computed(() => route.params.id as string)

useHead(() => ({
  title: `${t('navigation.projects')} - ${project?.value?.title || ''}`,
  meta: [
    { name: 'description', content: (project?.value?.description || '') as string }
  ]
}))

// Fetch projects via useFetch from public API
const { data, pending } = await useFetch('/api/projects.json')

const project = computed(() => {
  const list = (data.value as any[]) || []
  return list.find(p => p.id === projectId.value)
})

const progress = computed(() => {
  if (!project.value) return 0
  return Math.round((project.value.fundingRaised / project.value.fundingTarget) * 100)
})

// Badges
const statusBadgeColor = computed(() => {
  if (!project.value) return 'gray'
  return project.value.status === 'completed' ? 'green' : 'blue'
})

const statusBadgeLabel = computed(() => {
  if (!project.value) return ''
  return project.value.status === 'completed' ? t('projects.statusBadge.completed') : t('projects.statusBadge.ongoing')
})

// Modal state
const showApply = ref(false)
const investmentAmount = ref<number>(0)

const expectedReturn = computed(() => {
  if (!project.value || !investmentAmount.value) return 0
  return investmentAmount.value * (project.value.expectedROI / 100)
})

const confirmApply = () => {
  const toast = useToast()
  toast.add({
    title: t('auth.investmentSuccessful'),
    description: `${t('projects.investmentAmount')}: ${formatAmount(investmentAmount.value)}`,
    color: 'green'
  })
  showApply.value = false
  investmentAmount.value = 0
}

// Utils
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

const getRiskColor = (risk: string): string => {
  const classes: Record<string, string> = {
    low: 'text-green-600 dark:text-green-400',
    medium: 'text-yellow-600 dark:text-yellow-400',
    high: 'text-red-600 dark:text-red-400'
  }
  return classes[risk] || 'text-gray-600 dark:text-gray-400'
}

const getFileName = (path: string): string => {
  try { return path.split('/').pop() || path } catch { return path }
}

const downloadDocument = (docUrl: string) => {
  const link = document.createElement('a')
  link.href = docUrl
  link.download = getFileName(docUrl)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  const toast = useToast()
  toast.add({ title: t('auth.downloadStarted'), color: 'blue' })
}

// Derived Timeline
const timeline = computed(() => {
  if (!project.value) return [] as Array<{ title: string; date: string; description: string }>
  const items = [] as Array<{ title: string; date: string; description: string }>
  items.push({
    title: t('projects.projectStatus'),
    date: formatDate(project.value.startDate),
    description: currentLocale.value === 'fa' ? project.value.description : project.value.descriptionEn
  })
  items.push({
    title: t('projects.fundingProgress'),
    date: formatDate(project.value.updatedAt || project.value.startDate),
    description: `${progress.value}%`
  })
  items.push({
    title: t('projects.endDate'),
    date: formatDate(project.value.endDate),
    description: t('projects.projectDetails')
  })
  return items
})
</script>
