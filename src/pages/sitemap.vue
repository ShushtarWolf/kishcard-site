<template>
  <main class="max-w-6xl mx-auto p-6 space-y-6" dir="rtl" aria-labelledby="sitemap-title">
    <header>
      <h1 id="sitemap-title" class="text-2xl font-bold text-slate-800">نقشه سایت</h1>
      <p class="text-slate-500 mt-1">نمای کلی از صفحات مهم نئومسکن</p>
    </header>

    <section class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="bg-white rounded-2xl shadow p-6">
        <h2 class="font-semibold text-slate-800 mb-3">عمومی</h2>
        <ul class="space-y-2 text-slate-700">
          <li><NuxtLink to="/">صفحه اصلی</NuxtLink></li>
          <li><NuxtLink to="/dashboard">داشبورد</NuxtLink></li>
          <li><NuxtLink to="/services">خدمات</NuxtLink></li>
          <li><NuxtLink to="/jobs">فرصت‌های شغلی</NuxtLink></li>
          <li><NuxtLink to="/profile">پروفایل</NuxtLink></li>
        </ul>
      </div>

      <div class="bg-white rounded-2xl shadow p-6">
        <h2 class="font-semibold text-slate-800 mb-3">سرمایه‌گذاری</h2>
        <ul class="space-y-2 text-slate-700">
          <li><NuxtLink to="/projects">پروژه‌ها</NuxtLink></li>
          <li><NuxtLink to="/investments">سرمایه‌گذاری‌ها</NuxtLink></li>
          <li><NuxtLink to="/wallet">کیف پول</NuxtLink></li>
          <li><NuxtLink to="/advisor">مشاور سرمایه‌گذاری</NuxtLink></li>
          <li><NuxtLink to="/home-advisor">خانه‌دار شدن</NuxtLink></li>
        </ul>
      </div>

      <div class="bg-white rounded-2xl shadow p-6">
        <h2 class="font-semibold text-slate-800 mb-3">گردشگری</h2>
        <ul class="space-y-2 text-slate-700">
          <li><NuxtLink to="/reservations">رزروها</NuxtLink></li>
          <li><NuxtLink to="/tour/ai-planner">برنامه‌ریز هوشمند سفر</NuxtLink></li>
          <li><NuxtLink to="/coupons">کوپن‌ها</NuxtLink></li>
          <li><NuxtLink to="/services">راهنمای خدمات</NuxtLink></li>
        </ul>
      </div>
    </section>
  </main>
</template>

<script setup>
useHead({ title: 'نقشه سایت - نئومسکن' })
</script>


