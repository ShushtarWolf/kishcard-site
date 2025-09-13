<template>
  <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" dir="rtl" aria-labelledby="ai-planner-heading">
    <div class="space-y-6">
      <header class="space-y-1">
        <h1 id="ai-planner-heading" class="text-2xl font-bold text-gray-900 dark:text-white">{{ $t('aiPlanner.title') }}</h1>
        <p class="text-gray-600 dark:text-gray-300">{{ $t('aiPlanner.subtitle') }}</p>
      </header>

      <!-- Form -->
      <UCard class="glass-card">
        <form @submit.prevent="onSubmit" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" aria-describedby="formHelp">
          <!-- Budget -->
          <div>
            <label :for="ids.budget" class="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">{{ $t('aiPlanner.form.budget') }}</label>
            <UInput
              :id="ids.budget"
              v-model.number="formState.budget"
              type="number"
              inputmode="numeric"
              class="min-h-[44px]"
              :aria-invalid="Boolean(errors.budget)"
              :aria-describedby="errors.budget ? ids.budgetError : undefined"
              :placeholder="$t('aiPlanner.form.budgetPlaceholder') as string"
            />
            <p v-if="errors.budget" :id="ids.budgetError" class="mt-1 text-xs text-red-600">{{ errors.budget }}</p>
          </div>

          <!-- Days -->
          <div>
            <label :for="ids.days" class="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">{{ $t('aiPlanner.form.days') }}</label>
            <UInput
              :id="ids.days"
              v-model.number="formState.days"
              type="number"
              min="1"
              max="14"
              class="min-h-[44px]"
              :aria-invalid="Boolean(errors.days)"
              :aria-describedby="errors.days ? ids.daysError : undefined"
            />
            <p v-if="errors.days" :id="ids.daysError" class="mt-1 text-xs text-red-600">{{ errors.days }}</p>
          </div>

          <!-- Travelers -->
          <div>
            <label :for="ids.travelers" class="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">{{ $t('aiPlanner.form.travelers') }}</label>
            <UInput
              :id="ids.travelers"
              v-model.number="formState.travelers"
              type="number"
              min="1"
              max="8"
              class="min-h-[44px]"
              :aria-invalid="Boolean(errors.travelers)"
              :aria-describedby="errors.travelers ? ids.travelersError : undefined"
            />
            <p v-if="errors.travelers" :id="ids.travelersError" class="mt-1 text-xs text-red-600">{{ errors.travelers }}</p>
          </div>

          <!-- Interests -->
          <div class="md:col-span-2 lg:col-span-3">
            <fieldset>
              <legend class="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">{{ $t('aiPlanner.form.interests') }}</legend>
              <div class="flex flex-wrap gap-3" role="group" aria-label="interests">
                <label v-for="opt in interestOptions" :key="opt.value" class="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 cursor-pointer select-none min-h-[44px]">
                  <input type="checkbox" class="accent-blue-600" :value="opt.value" v-model="formState.interests" />
                  <span class="text-sm font-medium">{{ opt.label }}</span>
                </label>
              </div>
            </fieldset>
          </div>

          <div class="md:col-span-2 lg:col-span-3">
            <UButton type="submit" color="primary" class="min-h-[44px] px-5">{{ $t('aiPlanner.actions.generate') }}</UButton>
            <p id="formHelp" class="sr-only">{{ $t('aiPlanner.a11y.formHelp') }}</p>
          </div>
        </form>
      </UCard>

      <!-- Results -->
      <div v-if="itineraries.length" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <UCard v-for="(plan, idx) in itineraries" :key="idx" class="h-full flex flex-col">
          <div class="flex-1 flex flex-col gap-3">
            <div class="flex items-center justify-between">
              <h3 class="font-semibold text-gray-900 dark:text-white">{{ $t('aiPlanner.result.title') }} #{{ idx + 1 }}</h3>
              <span class="text-sm text-gray-600 dark:text-gray-300">{{ $t('aiPlanner.result.cost') }}: {{ formatAmount(plan.totalCost) }}</span>
            </div>
            <div>
              <p class="text-sm text-gray-700 dark:text-gray-300"><span class="font-medium">{{ $t('aiPlanner.result.lodging') }}:</span> {{ plan.lodging }}</p>
            </div>
            <div class="rounded-lg bg-gray-100 dark:bg-gray-800 h-32 flex items-center justify-center text-xs text-gray-600 dark:text-gray-300">
              {{ $t('aiPlanner.result.mapPlaceholder') }}
            </div>
            <div class="space-y-2">
              <p class="text-sm font-semibold">{{ $t('aiPlanner.result.daysPlan') }}</p>
              <ul class="list-none m-0 p-0 space-y-1">
                <li v-for="(day, d) in plan.days" :key="d" class="text-sm text-gray-700 dark:text-gray-300">
                  <span class="font-medium">{{ $t('aiPlanner.result.day') }} {{ d + 1 }}:</span>
                  {{ day }}
                </li>
              </ul>
            </div>
          </div>
          <div class="mt-4 flex items-center gap-3">
            <UButton size="sm" class="min-h-[44px]">{{ $t('aiPlanner.actions.viewDetails') }}</UButton>
            <UButton size="sm" variant="outline" :disabled="true" class="min-h-[44px]">{{ $t('aiPlanner.actions.downloadPdf') }}</UButton>
          </div>
        </UCard>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
type Plan = {
  totalCost: number
  lodging: string
  days: string[]
}

const { t } = useI18n()

const ids = {
  budget: 'budget-input',
  budgetError: 'budget-error',
  days: 'days-input',
  daysError: 'days-error',
  travelers: 'travelers-input',
  travelersError: 'travelers-error'
}

const interestOptions = [
  { value: 'beach', label: useI18n().t('aiPlanner.interests.beach') },
  { value: 'shopping', label: useI18n().t('aiPlanner.interests.shopping') },
  { value: 'water', label: useI18n().t('aiPlanner.interests.water') },
  { value: 'nature', label: useI18n().t('aiPlanner.interests.nature') },
  { value: 'culture', label: useI18n().t('aiPlanner.interests.culture') }
]

const formState = reactive({
  budget: 0 as number,
  days: 3 as number,
  travelers: 1 as number,
  interests: [] as string[]
})

const errors = reactive({
  budget: '',
  days: '',
  travelers: ''
})

const itineraries = ref<Plan[]>([])

const validate = () => {
  errors.budget = ''
  errors.days = ''
  errors.travelers = ''

  if (!formState.budget || formState.budget < 1_000_000) {
    errors.budget = t('aiPlanner.validation.budget') as string
  }
  if (!formState.days || formState.days < 1 || formState.days > 14) {
    errors.days = t('aiPlanner.validation.days') as string
  }
  if (!formState.travelers || formState.travelers < 1 || formState.travelers > 8) {
    errors.travelers = t('aiPlanner.validation.travelers') as string
  }

  return !errors.budget && !errors.days && !errors.travelers
}

const onSubmit = () => {
  if (!validate()) return
  itineraries.value = generatePlans()
}

const generatePlans = (): Plan[] => {
  const lodgingOptions = [t('aiPlanner.lodging.hotel'), t('aiPlanner.lodging.apartment'), t('aiPlanner.lodging.ecolodge')]
  const dayTemplates = [
    t('aiPlanner.templates.beachMorningShoppingEvening'),
    t('aiPlanner.templates.natureHikePicnic'),
    t('aiPlanner.templates.waterSportsMarina'),
    t('aiPlanner.templates.culturalMuseumBazaar'),
    t('aiPlanner.templates.relaxCafeSunset')
  ] as string[]

  const perDayCost = Math.max(1_000_000, Math.floor(formState.budget / Math.max(1, formState.days)))

  const createOne = (): Plan => {
    const days: string[] = []
    for (let i = 0; i < formState.days; i++) {
      const choice = dayTemplates[(i + Math.floor(Math.random() * dayTemplates.length)) % dayTemplates.length]
      days.push(choice)
    }
    return {
      totalCost: perDayCost * formState.days * Math.max(1, formState.travelers),
      lodging: lodgingOptions[Math.floor(Math.random() * lodgingOptions.length)] as string,
      days
    }
  }

  return [createOne(), createOne(), createOne()]
}

const formatAmount = (num: number) => new Intl.NumberFormat('fa-IR').format(num) + ' ' + t('aiPlanner.currency')
</script>


