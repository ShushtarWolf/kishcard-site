<template>
  <main class="max-w-6xl mx-auto p-6 space-y-4" dir="rtl" aria-labelledby="help-title">
    <h1 id="help-title" class="text-2xl font-bold text-slate-800">راهنما</h1>
    <UCard>
      <p class="text-slate-600">این صفحه به‌زودی تکمیل می‌شود.</p>
    </UCard>
  </main>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

useHead({
  title: 'راهنما - نئومسکن',
  meta: [
    { name: 'description', content: 'کمک و راهنمای استفاده از خدمات نئومسکن' }
  ]
})
</script>


