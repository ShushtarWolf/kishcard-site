<template>
  <div class="bg-gradient-to-b from-blue-50 to-white min-h-screen flex flex-col" dir="rtl">
    <main class="flex-grow flex flex-col justify-center items-center text-center py-16">
      <h1 class="text-2xl font-bold text-gray-800 mb-2">نقش خود را انتخاب کنید</h1>
      <p class="text-gray-500 mb-10">برای ادامه، یکی از نقش‌های زیر را انتخاب کنید</p>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl px-6">
        <!-- Tourist -->
        <div class="bg-white rounded-xl shadow-md p-6 flex flex-col items-center">
          <div class="bg-green-100 p-4 rounded-full mb-4">
            <span class="material-icons text-green-600 text-4xl">beach_access</span>
          </div>
          <h2 class="text-lg font-semibold mb-2">گردشگر / بازدیدکننده</h2>
          <p class="text-sm text-gray-500 mb-6">رزرو جاذبه‌ها، کوپن‌های تخفیف و خدمات سفر در کیش</p>
          <button onclick="window.location.href='/dashboard/tourist'" class="w-full py-3 bg-green-600 hover:bg-green-700 text-white rounded-full shadow">
            ورود به داشبورد گردشگر
          </button>
        </div>

        <!-- Resident -->
        <div class="bg-white rounded-xl shadow-md p-6 flex flex-col items-center">
          <div class="bg-blue-100 p-4 rounded-full mb-4">
            <span class="material-icons text-blue-600 text-4xl">home</span>
          </div>
          <h2 class="text-lg font-semibold mb-2">کیشوند</h2>
          <p class="text-sm text-gray-500 mb-6">دسترسی به پروژه‌های سرمایه‌گذاری، خدمات مالی و مزایای محلی</p>
          <button onclick="window.location.href='/dashboard/resident'" class="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow">
            ورود به داشبورد کیشوند
          </button>
        </div>
      </div>
    </main>
  </div>
  
</template>

<script setup lang="ts">
useHead({
  title: 'کارت کیشوندی',
  htmlAttrs: { lang: 'fa', dir: 'rtl' },
  meta: [
    { charset: 'UTF-8' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1.0' }
  ],
  link: []
})
</script>
