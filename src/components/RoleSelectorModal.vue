<template>
  <div v-if="isVisible" class="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
    <div class="bg-white rounded-2xl shadow-lg w-full max-w-lg p-8 space-y-6 text-center" dir="rtl">
      <h2 class="text-xl font-bold text-sky-700">انتخاب نقش</h2>
      <p class="text-slate-600">برای ورود، نقش خود را انتخاب کنید:</p>

      <div class="grid grid-cols-2 gap-6 mt-6">
        <button @click="selectRole('resident')" class="p-6 rounded-xl border hover:border-sky-500 hover:shadow text-slate-700">
          <div class="text-4xl mb-2">🏠</div>
          <h3 class="font-bold">کیشوند</h3>
          <p class="text-xs text-slate-500 mt-1">دسترسی به داشبورد و خدمات شهری</p>
        </button>
        <button @click="selectRole('tourist')" class="p-6 rounded-xl border hover:border-sky-500 hover:shadow text-slate-700">
          <div class="text-4xl mb-2">✈️</div>
          <h3 class="font-bold">گردشگر</h3>
          <p class="text-xs text-slate-500 mt-1">پیشنهادات سفر و خدمات گردشگری</p>
        </button>
      </div>
    </div>
  </div>
  
</template>

<script setup lang="ts">
const show = ref(true)
const router = useRouter()
const route = useRoute()

const isVisible = computed(() => show.value && route.path === '/')

onMounted(() => {
  if (process.client) {
    const saved = localStorage.getItem('userRole')
    if (saved) show.value = false
  }
})

function selectRole(role: 'resident' | 'tourist') {
  if (!process.client) return
  localStorage.setItem('userRole', role)
  show.value = false
  if (role === 'resident') {
    router.push('/dashboard/resident')
  } else if (role === 'tourist') {
    router.push('/dashboard/tourist')
  }
}
</script>


