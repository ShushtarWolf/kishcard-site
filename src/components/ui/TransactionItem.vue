<template>
  <li class="flex items-center justify-between p-4 rounded-xl border border-gray-200 dark:border-gray-700">
    <div class="flex items-center gap-3">
      <div :class="iconWrapperClass" class="w-10 h-10 rounded-full flex items-center justify-center">
        <SvgIcon :name="icon" :size="20" />
      </div>
      <div>
        <p class="font-medium text-gray-900 dark:text-white">{{ title }}</p>
        <p class="text-xs text-gray-500 dark:text-gray-400">{{ relativeTime }}</p>
      </div>
    </div>
    <span :class="amountClass">{{ amount }}</span>
  </li>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import SvgIcon from "~/components/ui/SvgIcon.vue"

interface Props {
  icon: string
  title: string
  amount: string
  type?: 'success' | 'danger'
  daysAgo?: number
}
const props = defineProps<Props>()

const amountClass = computed(() =>
  props.type === 'success' ? 'text-green-600 dark:text-green-400 font-bold' : 'text-red-600 dark:text-red-400 font-bold'
)

const iconWrapperClass = computed(() =>
  props.type === 'success'
    ? 'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400'
    : 'bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400'
)

const relativeTime = computed(() => `${props.daysAgo ?? 2} روز پیش`)
</script>
