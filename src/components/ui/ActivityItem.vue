<template>
  <li class="flex items-center justify-between p-4 rounded-xl bg-white/10 backdrop-blur-lg">
    <div class="flex items-center space-x-3 rtl:space-x-reverse">
      <SvgIcon :name="icon" class="icon-md"/>
      <span class="font-medium">{{ text }}</span>
    </div>
    <span class="text-xs text-neutral">{{ time }}</span>
  </li>
</template>

<script setup>
import SvgIcon from "~/components/ui/SvgIcon.vue"

defineProps({
  icon: String,
  text: String,
  time: String
})
</script>

<style scoped>
.icon-md {
  @apply text-xl text-primary;
}
</style>
