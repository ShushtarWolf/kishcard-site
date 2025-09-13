<template>
  <div class="empty-state" :class="containerClass">
    <div class="empty-content">
      <!-- Icon -->
      <div class="empty-icon" :class="iconClass">
        <SvgIcon :name="iconName" :size="iconSize" />
      </div>
      
      <!-- Title -->
      <h3 class="empty-title" :class="titleClass">
        {{ title }}
      </h3>
      
      <!-- Description -->
      <p class="empty-description" :class="descriptionClass">
        {{ description }}
      </p>
      
      <!-- Action Buttons -->
      <div v-if="showActions" class="empty-actions">
        <UButton
          v-if="showPrimaryAction"
          @click="$emit('primaryAction')"
          :loading="isLoading"
          class="touch-target"
        >
          <template #leading>
            <SvgIcon :name="primaryActionIcon" :size="16" />
          </template>
          {{ primaryActionText }}
        </UButton>
        
        <UButton
          v-if="showSecondaryAction"
          variant="outline"
          @click="$emit('secondaryAction')"
          class="touch-target"
        >
          <template #leading>
            <SvgIcon :name="secondaryActionIcon" :size="16" />
          </template>
          {{ secondaryActionText }}
        </UButton>
      </div>
      
      <!-- Additional Content Slot -->
      <div v-if="$slots.default" class="empty-additional">
        <slot />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  title?: string
  description?: string
  type?: 'noData' | 'noResults' | 'noProjects' | 'noInvestments' | 'noCoupons' | 'noJobs' | 'noNotifications' | 'noTransactions' | 'noReservations' | 'noInstallments' | 'custom'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  showPrimaryAction?: boolean
  showSecondaryAction?: boolean
  primaryActionText?: string
  secondaryActionText?: string
  primaryActionIcon?: string
  secondaryActionIcon?: string
  isLoading?: boolean
  class?: string
}

const props = withDefaults(defineProps<Props>(), {
  title: 'No data available',
  description: 'There is no data to display at the moment.',
  type: 'noData',
  size: 'md',
  showPrimaryAction: false,
  showSecondaryAction: false,
  primaryActionText: 'Add New',
  secondaryActionText: 'Learn More',
  primaryActionIcon: 'plus',
  secondaryActionIcon: 'information-circle',
  isLoading: false,
  class: ''
})

const emit = defineEmits<{
  primaryAction: []
  secondaryAction: []
}>()

const { t } = useI18n()

// Computed properties for dynamic content
const iconName = computed(() => {
  const icons = {
    noData: 'document-text',
    noResults: 'magnifying-glass',
    noProjects: 'building-office',
    noInvestments: 'chart-bar',
    noCoupons: 'ticket',
    noJobs: 'briefcase',
    noNotifications: 'bell',
    noTransactions: 'credit-card',
    noReservations: 'calendar',
    noInstallments: 'clock',
    custom: 'document-text'
  }
  return icons[props.type]
})

const iconSize = computed(() => {
  const sizes = {
    sm: 32,
    md: 48,
    lg: 64,
    xl: 80
  }
  return sizes[props.size]
})

const containerClass = computed(() => {
  const baseClass = 'flex items-center justify-center min-h-[200px] p-8'
  const sizeClass = {
    sm: 'min-h-[150px] p-4',
    md: 'min-h-[200px] p-8',
    lg: 'min-h-[300px] p-12',
    xl: 'min-h-[400px] p-16'
  }
  return `${baseClass} ${sizeClass[props.size]} ${props.class}`
})

const iconClass = computed(() => {
  const baseClass = 'flex items-center justify-center rounded-full mb-4'
  const typeClasses = {
    noData: 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400',
    noResults: 'bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400',
    noProjects: 'bg-purple-100 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400',
    noInvestments: 'bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400',
    noCoupons: 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/20 dark:text-yellow-400',
    noJobs: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400',
    noNotifications: 'bg-orange-100 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400',
    noTransactions: 'bg-pink-100 text-pink-600 dark:bg-pink-900/20 dark:text-pink-400',
    noReservations: 'bg-teal-100 text-teal-600 dark:bg-teal-900/20 dark:text-teal-400',
    noInstallments: 'bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400',
    custom: 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
  }
  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-16 h-16',
    lg: 'w-20 h-20',
    xl: 'w-24 h-24'
  }
  return `${baseClass} ${typeClasses[props.type]} ${sizeClasses[props.size]}`
})

const titleClass = computed(() => {
  const sizeClasses = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
    xl: 'text-3xl'
  }
  return `${sizeClasses[props.size]} font-semibold text-gray-900 dark:text-white mb-2`
})

const descriptionClass = computed(() => {
  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl'
  }
  return `${sizeClasses[props.size]} text-gray-600 dark:text-gray-400 mb-6 max-w-md text-center`
})

const showActions = computed(() => {
  return props.showPrimaryAction || props.showSecondaryAction
})
</script>

<style scoped>
.empty-content {
  text-align: center;
  max-width: 500px;
}

.empty-actions {
  display: flex;
  gap: 0.75rem;
  justify-content: center;
  flex-wrap: wrap;
}

.empty-additional {
  margin-top: 1.5rem;
}

@media (max-width: 640px) {
  .empty-actions {
    flex-direction: column;
    align-items: center;
  }
  
  .empty-actions .touch-target {
    width: 100%;
    max-width: 200px;
  }
}
</style>
