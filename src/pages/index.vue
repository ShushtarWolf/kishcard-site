<template>
  <main class="max-w-5xl mx-auto py-16 px-6" dir="rtl">
    <header class="text-center mb-12">
      <h1 class="text-2xl font-bold text-sky-700">نقش خود را انتخاب کنید</h1>
      <p class="text-slate-500 mt-2">برای ادامه، یکی از نقش‌های زیر را انتخاب کنید</p>
    </header>
    <section class="grid md:grid-cols-2 gap-8">
      <div class="bg-white rounded-2xl shadow p-8 flex flex-col items-center text-center hover:shadow-lg transition">
        <div class="h-16 w-16 bg-sky-100 text-sky-600 rounded-full grid place-items-center text-2xl">🏠</div>
        <h2 class="mt-4 font-bold text-lg text-slate-700">کیشوند</h2>
        <p class="text-sm text-slate-500 mt-2">دسترسی به پروژه‌های سرمایه‌گذاری، خدمات مالی و مزایای محلی.</p>
        <button @click="handleSelect('resident')" class="mt-6 bg-sky-600 hover:bg-sky-700 text-white rounded-lg px-6 py-2 font-bold">
          ادامه
        </button>
      </div>
      <div class="bg-white rounded-2xl shadow p-8 flex flex-col items-center text-center hover:shadow-lg transition">
        <div class="h-16 w-16 bg-green-100 text-green-600 rounded-full grid place-items-center text-2xl">🌴</div>
        <h2 class="mt-4 font-bold text-lg text-slate-700">گردشگر/بازدیدکننده</h2>
        <p class="text-sm text-slate-500 mt-2">رزرو جاذبه‌ها، کوپن‌ها و خدمات سفر در کیش.</p>
        <button @click="handleSelect('tourist')" class="mt-6 bg-green-600 hover:bg-green-700 text-white rounded-lg px-6 py-2 font-bold">
          ادامه
        </button>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
const router = useRouter()
function handleSelect(role: 'resident' | 'tourist') {
  if (process.client) {
    localStorage.setItem('userRole', role)
  }
  router.push('/home')
}
</script>

<style scoped>
</style>