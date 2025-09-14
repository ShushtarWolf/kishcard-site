<template>
  <div class="glass p-6 rounded-2xl shadow-md hover:shadow-xl transition flex flex-col justify-between">
    <!-- Title & Category -->
    <div>
      <h2 class="text-xl font-bold mb-1">{{ title }}</h2>
      <p class="text-sm text-neutral">{{ category }}</p>
    </div>

    <!-- Progress -->
    <div class="mt-4">
      <div class="w-full bg-white/20 rounded-full h-2.5 mb-2">
        <div class="bg-primary h-2.5 rounded-full" :style="{ width: `${progress}%` }"></div>
      </div>
      <p class="text-xs text-neutral">{{ progress }}٪ تکمیل</p>
    </div>

    <!-- Status -->
    <div class="mt-2">
      <span
        class="px-3 py-1 text-xs rounded-full"
        :class="statusClass"
      >
        {{ status }}
      </span>
    </div>

    <!-- CTA -->
    <UButton
      class="mt-4"
      color="primary"
      variant="solid"
      label="مشاهده جزئیات"
      @click="goTo"
    />
  </div>
  
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps<{ 
  title: string,
  category: string,
  progress: number,
  status: string,
  link?: string
}>()

const router = useRouter()

const statusClass = computed(() => {
  const s = props.status || ''
  if (s.includes('فعال')) return 'bg-green-500/20 text-green-600'
  if (s.includes('نزدیک')) return 'bg-yellow-500/20 text-yellow-600'
  if (s.includes('قابل')) return 'bg-blue-500/20 text-blue-600'
  return 'bg-gray-500/20 text-gray-600'
})

function goTo() {
  if (props.link) {
    router.push(props.link)
  }
}
</script>


