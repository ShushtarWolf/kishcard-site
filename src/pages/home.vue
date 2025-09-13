<template>
  <div class="min-h-screen" dir="rtl">
    <!-- Header -->
    <header class="w-full bg-white shadow-md flex items-center justify-between px-6 py-3">
      <NuxtLink to="/" class="flex items-center gap-2">
        <img src="/logo.png" alt="Vira Kish" class="h-8 w-auto">
        <span class="font-bold text-lg text-gray-700">کارت کیشوندی</span>
      </NuxtLink>
      <nav class="hidden md:flex gap-6 text-gray-700">
        <NuxtLink to="/dashboard" class="hover:text-blue-600">داشبورد</NuxtLink>
        <template v-if="role==='resident'">
          <NuxtLink to="/projects" class="hover:text-blue-600">پروژه‌ها</NuxtLink>
          <NuxtLink to="/services" class="hover:text-blue-600">خدمات</NuxtLink>
          <NuxtLink to="/wallet" class="hover:text-blue-600">کیف پول</NuxtLink>
          <NuxtLink to="/profile" class="hover:text-blue-600">پروفایل</NuxtLink>
        </template>
        <template v-else>
          <NuxtLink to="/services" class="hover:text-blue-600">خدمات</NuxtLink>
          <NuxtLink to="/reservations" class="hover:text-blue-600">رزروها</NuxtLink>
          <NuxtLink to="/profile" class="hover:text-blue-600">پروفایل</NuxtLink>
        </template>
      </nav>
    </header>

    <!-- Content -->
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

    <!-- Footer: uses global layout footer -->
  </div>
</template>

<script setup lang="ts">
const router = useRouter()
const role = ref<'resident' | 'tourist'>('tourist')

onMounted(() => {
  if (!process.client) return
  const saved = localStorage.getItem('userRole') as 'resident' | 'tourist' | null
  if (!saved) {
    router.push('/role')
    return
  }
  role.value = saved
})
</script>


