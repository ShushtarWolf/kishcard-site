<template>
  <div class="min-h-screen" dir="rtl">
    <main class="max-w-7xl mx-auto px-6 py-12">
      <div v-if="role==='resident'">
        <h1 class="text-2xl font-bold text-sky-700">به داشبورد کیشوند خوش آمدید</h1>
        <p class="text-slate-600 mt-2">خدمات ویژه ساکنان: سرمایه‌گذاری، خدمات محلی و مزایا.</p>
        <div class="grid md:grid-cols-3 gap-6 mt-8">
          <NuxtLink to="/projects" class="p-6 rounded-xl border hover:border-sky-500 hover:shadow">پروژه‌های سرمایه‌گذاری</NuxtLink>
          <NuxtLink to="/wallet" class="p-6 rounded-xl border hover:border-sky-500 hover:shadow">کیف پول و تراکنش‌ها</NuxtLink>
          <NuxtLink to="/services" class="p-6 rounded-xl border hover:border-sky-500 hover:shadow">خدمات شهری</NuxtLink>
        </div>
      </div>
      <div v-else>
        <h1 class="text-2xl font-bold text-green-700">به داشبورد گردشگر خوش آمدید</h1>
        <p class="text-slate-600 mt-2">خدمات گردشگری: رزرو هتل، حمل‌ونقل و جاذبه‌ها.</p>
        <div class="grid md:grid-cols-3 gap-6 mt-8">
          <NuxtLink to="/reservations" class="p-6 rounded-xl border hover:border-green-500 hover:shadow">رزروها</NuxtLink>
          <NuxtLink to="/services" class="p-6 rounded-xl border hover:border-green-500 hover:shadow">خدمات سفر</NuxtLink>
          <NuxtLink to="/reservations" class="p-6 rounded-xl border hover:border-green-500 hover:shadow">جاذبه‌ها</NuxtLink>
        </div>
      </div>
    </main>

  </div>
</template>

<script setup lang="ts">
const role = ref<'resident' | 'tourist'>('tourist')

onMounted(() => {
  if (!process.client) return
  const saved = localStorage.getItem('userRole') as 'resident' | 'tourist' | null
  if (saved) {
    role.value = saved
  }
})

useHead({
  title: 'خانه - نئومسکن',
  meta: [
    { name: 'description', content: 'داشبورد آغازین برای کاربران کیشوند و گردشگر' }
  ]
})
</script>


