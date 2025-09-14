<template>
  <main class="max-w-6xl mx-auto p-6 space-y-4" dir="rtl" aria-labelledby="contact-title">
    <h1 id="contact-title" class="text-2xl font-bold text-slate-800">تماس با ما</h1>
    <UCard>
      <p class="text-slate-600">این صفحه به‌زودی تکمیل می‌شود.</p>
    </UCard>
  </main>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

useHead({
  title: 'تماس با ما - نئومسکن',
  meta: [
    { name: 'description', content: 'راه‌های ارتباط با تیم نئومسکن' }
  ]
})
</script>


