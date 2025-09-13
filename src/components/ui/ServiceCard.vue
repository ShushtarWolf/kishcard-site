<template>
  <div class="glass p-6 rounded-xl shadow-md flex flex-col items-center text-center space-y-3 cursor-pointer hover:shadow-lg transition">
    <SvgIcon :name="icon" class="icon-lg"/>
    <h3 class="font-semibold text-lg">{{ title }}</h3>
    <p class="text-sm text-neutral">{{ desc }}</p>
  </div>
</template>

<script setup lang="ts">
import SvgIcon from "~/components/ui/SvgIcon.vue"

const _props = withDefaults(defineProps<{ icon?: string; title?: string; desc?: string }>(), {
  icon: '',
  title: '',
  desc: ''
})

defineOptions({
  name: 'ServiceCard'
})
</script>

<style scoped>
.icon-lg {
  @apply text-primary text-4xl;
}
</style>
