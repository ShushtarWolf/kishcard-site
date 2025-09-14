<template>
  <div @click="goTo" class="glass p-4 rounded-xl cursor-pointer hover:shadow-lg transition text-center">
    <SvgIcon :name="icon" class="icon-lg"/>
    <h3 class="mt-2 font-semibold">{{ title }}</h3>
    <p class="text-primary font-bold">{{ value }}</p>
  </div>
</template>

<script setup>
defineProps({
  icon: String,
  title: String,
  value: String,
  link: String
})

import { useRouter } from "vue-router"
import SvgIcon from "~/components/ui/SvgIcon.vue"

const props = defineProps(["link"])
const router = useRouter()
const goTo = () => {
  if (props.link) router.push(props.link)
}
</script>

<style scoped>
.icon-lg {
  @apply text-3xl text-primary;
}
</style>
