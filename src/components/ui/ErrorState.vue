<template>
  <div class="error-state" :class="containerClass">
    <div class="error-content">
      <!-- Error Icon -->
      <div class="error-icon" :class="iconClass">
        <SvgIcon :name="iconName" :size="iconSize" />
      </div>
      
      <!-- Error Title -->
      <h3 class="error-title" :class="titleClass">
        {{ title }}
      </h3>
      
      <!-- Error Message -->
      <p class="error-message" :class="messageClass">
        {{ message }}
      </p>
      
      <!-- Error Details (if provided) -->
      <details v-if="details" class="error-details">
        <summary class="error-details-summary">
          {{ $t('common.technicalDetails') }}
        </summary>
        <pre class="error-details-content">{{ details }}</pre>
      </details>
      
      <!-- Action Buttons -->
      <div v-if="showActions" class="error-actions">
        <UButton
          v-if="showRetry"
          @click="$emit('retry')"
          :loading="isRetrying"
          class="touch-target"
        >
          <template #leading>
            <SvgIcon name="arrow-path" :size="16" />
          </template>
          {{ retryText }}
        </UButton>
        
        <UButton
          v-if="showGoBack"
          variant="outline"
          @click="$emit('goBack')"
          class="touch-target"
        >
          <template #leading>
            <SvgIcon name="arrow-left" :size="16" />
          </template>
          {{ goBackText }}
        </UButton>
        
        <UButton
          v-if="showHome"
          variant="ghost"
          @click="$emit('goHome')"
          class="touch-target"
        >
          <template #leading>
            <SvgIcon name="home" :size="16" />
          </template>
          {{ homeText }}
        </UButton>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  title?: string
  message?: string
  details?: string
  type?: 'error' | 'warning' | 'info' | 'network' | 'notFound' | 'unauthorized'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  showRetry?: boolean
  showGoBack?: boolean
  showHome?: boolean
  isRetrying?: boolean
  retryText?: string
  goBackText?: string
  homeText?: string
  class?: string
}

const props = withDefaults(defineProps<Props>(), {
  title: 'Something went wrong',
  message: 'An unexpected error occurred. Please try again.',
  type: 'error',
  size: 'md',
  showRetry: true,
  showGoBack: false,
  showHome: false,
  isRetrying: false,
  retryText: 'Try Again',
  goBackText: 'Go Back',
  homeText: 'Go Home',
  class: ''
})

const emit = defineEmits<{
  retry: []
  goBack: []
  goHome: []
}>()

const { t } = useI18n()

// Computed properties for dynamic content
const iconName = computed(() => {
  const icons = {
    error: 'exclamation-triangle',
    warning: 'exclamation-circle',
    info: 'information-circle',
    network: 'wifi',
    notFound: 'magnifying-glass',
    unauthorized: 'lock-closed'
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
    error: 'bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400',
    warning: 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/20 dark:text-yellow-400',
    info: 'bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400',
    network: 'bg-orange-100 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400',
    notFound: 'bg-gray-100 text-gray-600 dark:bg-gray-900/20 dark:text-gray-400',
    unauthorized: 'bg-purple-100 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400'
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

const messageClass = computed(() => {
  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl'
  }
  return `${sizeClasses[props.size]} text-gray-600 dark:text-gray-400 mb-6 max-w-md text-center`
})

const showActions = computed(() => {
  return props.showRetry || props.showGoBack || props.showHome
})
</script>

<style scoped>
.error-content {
  text-align: center;
  max-width: 500px;
}

.error-actions {
  display: flex;
  gap: 0.75rem;
  justify-content: center;
  flex-wrap: wrap;
}

.error-details {
  margin-top: 1rem;
  text-align: left;
}

.error-details-summary {
  cursor: pointer;
  font-size: 0.875rem;
  color: #6b7280;
  margin-bottom: 0.5rem;
}

.error-details-summary:hover {
  color: #374151;
}

.dark .error-details-summary {
  color: #9ca3af;
}

.dark .error-details-summary:hover {
  color: #d1d5db;
}

.error-details-content {
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 0.375rem;
  padding: 0.75rem;
  font-size: 0.75rem;
  color: #374151;
  overflow-x: auto;
  white-space: pre-wrap;
  word-break: break-word;
}

.dark .error-details-content {
  background: #1f2937;
  border-color: #374151;
  color: #d1d5db;
}

@media (max-width: 640px) {
  .error-actions {
    flex-direction: column;
    align-items: center;
  }
  
  .error-actions .touch-target {
    width: 100%;
    max-width: 200px;
  }
}
</style>
