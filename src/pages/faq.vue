<template>
  <main class="max-w-6xl mx-auto p-6 space-y-4" dir="rtl" aria-labelledby="faq-title">
    <h1 id="faq-title" class="text-2xl font-bold text-slate-800">سوالات متداول</h1>
    <UCard>
      <p class="text-slate-600">این صفحه به‌زودی تکمیل می‌شود.</p>
    </UCard>
  </main>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

useHead({
  title: 'سوالات متداول - نئومسکن',
  meta: [
    { name: 'description', content: 'پرسش‌ها و پاسخ‌های متداول درباره نئومسکن' }
  ]
})
</script>


