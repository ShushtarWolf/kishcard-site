<template>
  <div class="loading-spinner" :class="sizeClass">
    <div class="spinner" :class="variantClass">
      <div class="spinner-inner"></div>
    </div>
    <p v-if="text" class="loading-text">{{ text }}</p>
  </div>
</template>

<script setup lang="ts">
interface Props {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  variant?: 'primary' | 'secondary' | 'white' | 'glass'
  text?: string
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  variant: 'primary',
  text: ''
})

const sizeClass = computed(() => {
  const sizes = {
    sm: 'loading-sm',
    md: 'loading-md', 
    lg: 'loading-lg',
    xl: 'loading-xl'
  }
  return sizes[props.size]
})

const variantClass = computed(() => {
  const variants = {
    primary: 'spinner-primary',
    secondary: 'spinner-secondary',
    white: 'spinner-white',
    glass: 'spinner-glass'
  }
  return variants[props.variant]
})
</script>

<style scoped>
.loading-spinner {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}

.loading-sm {
  padding: 1rem;
}

.loading-md {
  padding: 2rem;
}

.loading-lg {
  padding: 3rem;
}

.loading-xl {
  padding: 4rem;
}

.spinner {
  position: relative;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

.spinner-inner {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  border-radius: 50%;
  border: 2px solid transparent;
  border-top-color: currentColor;
}

.spinner-primary {
  color: #3b82f6;
}

.spinner-secondary {
  color: #6b7280;
}

.spinner-white {
  color: #ffffff;
}

.spinner-glass {
  color: rgba(255, 255, 255, 0.8);
}

.loading-sm .spinner {
  width: 1.5rem;
  height: 1.5rem;
}

.loading-md .spinner {
  width: 2rem;
  height: 2rem;
}

.loading-lg .spinner {
  width: 3rem;
  height: 3rem;
}

.loading-xl .spinner {
  width: 4rem;
  height: 4rem;
}

.loading-text {
  font-size: 0.875rem;
  color: #6b7280;
  text-align: center;
  margin: 0;
}

.spinner-white + .loading-text {
  color: rgba(255, 255, 255, 0.8);
}

.spinner-glass + .loading-text {
  color: rgba(255, 255, 255, 0.8);
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
