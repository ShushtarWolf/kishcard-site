<template>
  <main class="max-w-6xl mx-auto p-6 space-y-4" dir="rtl" aria-labelledby="privacy-title">
    <h1 id="privacy-title" class="text-2xl font-bold text-slate-800">سیاست حریم خصوصی</h1>
    <UCard>
      <p class="text-slate-600">این صفحه به‌زودی تکمیل می‌شود.</p>
    </UCard>
  </main>
  </template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

useHead({
  title: 'حریم خصوصی - نئومسکن',
  meta: [
    { name: 'description', content: 'سیاست‌ها و رویه‌های حریم خصوصی در نئومسکن' }
  ]
})
</script>


