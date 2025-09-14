<template>
  <div class="p-4 md:p-6 space-y-6" dir="rtl">
    <AiTripPlanner />
  </div>
  
</template>

<script setup lang="ts">
import { defineAsyncComponent } from 'vue'
const AiTripPlanner = defineAsyncComponent(() => import('~/components/travel/AiTripPlanner.vue'))

useHead({
  title: 'برنامه‌ریز هوشمند سفر - نئومسکن',
  meta: [
    { name: 'description', content: 'طراحی برنامه سفر شخصی با کمک هوش مصنوعی' }
  ]
})
</script>


