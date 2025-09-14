<template>
  <main class="max-w-6xl mx-auto p-6 space-y-4" dir="rtl" aria-labelledby="cookies-title">
    <h1 id="cookies-title" class="text-2xl font-bold text-slate-800">کوکی‌ها</h1>
    <UCard>
      <p class="text-slate-600">این صفحه به‌زودی تکمیل می‌شود.</p>
    </UCard>
  </main>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

useHead({
  title: 'کوکی‌ها - نئومسکن',
  meta: [
    { name: 'description', content: 'اطلاعات مربوط به استفاده از کوکی‌ها در نئومسکن' }
  ]
})
</script>


