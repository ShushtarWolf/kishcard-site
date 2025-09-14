<template>
  <main class="max-w-6xl mx-auto p-6 space-y-4" dir="rtl" aria-labelledby="terms-title">
    <h1 id="terms-title" class="text-2xl font-bold text-slate-800">شرایط استفاده</h1>
    <UCard>
      <p class="text-slate-600">این صفحه به‌زودی تکمیل می‌شود.</p>
    </UCard>
  </main>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

useHead({
  title: 'شرایط استفاده - نئومسکن',
  meta: [
    { name: 'description', content: 'شرایط و قوانین استفاده از خدمات نئومسکن' }
  ]
})
</script>


