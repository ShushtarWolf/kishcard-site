<template>
  <UButton
    color="primary"
    variant="soft"
    class="w-full h-full flex flex-col items-center justify-center rounded-xl py-4"
    :aria-label="label"
  >
    <SvgIcon :name="icon" :size="24" class="text-primary" />
    <span class="mt-2 text-sm font-semibold">{{ label }}</span>
  </UButton>
</template>

<script setup lang="ts">
interface Props {
  icon: string
  label: string
}
const props = defineProps<Props>()

import SvgIcon from "~/components/ui/SvgIcon.vue"
</script>
