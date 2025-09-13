<template>
  <main class="max-w-6xl mx-auto p-6 space-y-10" dir="rtl">
    <!-- Header -->
    <header class="text-center space-y-2">
      <h1 class="text-3xl font-extrabold bg-gradient-to-r from-sky-500 to-indigo-600 bg-clip-text text-transparent">
        پیشنهاد هوشمند سرمایه‌گذاری
      </h1>
      <p class="text-slate-500">ورودی‌ها را وارد کنید و بهترین استراتژی‌ها را دریافت کنید</p>
    </header>

    <!-- Form -->
    <section class="rounded-3xl backdrop-blur-xl bg-white/70 border border-white/30 shadow-lg p-8 space-y-6">
      <h2 class="font-bold text-xl text-slate-700 flex items-center gap-2">
        <Icon name="lucide:sliders" class="w-5 h-5 text-indigo-500" />
        ورودی‌ها
      </h2>
      <form class="grid gap-6 md:grid-cols-2" @submit.prevent="handleSubmit" novalidate>
        <div>
          <label for="advisor-capital" class="text-sm font-medium">سرمایه کل فعلی (ریال)</label>
          <input
            id="advisor-capital"
            v-model.number="capital"
            type="number"
            min="1000000"
            :aria-invalid="capitalError ? 'true' : 'false'"
            :aria-describedby="capitalError ? 'capital-error' : undefined"
            class="w-full h-11 rounded-xl border px-3 bg-white/80 backdrop-blur focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            placeholder="مثلاً ۳,۰۰۰,۰۰۰,۰۰۰"
            required
          />
          <p v-if="capitalError" id="capital-error" class="text-red-600 text-sm mt-1">حداقل باید ۱,۰۰۰,۰۰۰ ریال باشد</p>
        </div>
        <div>
          <label for="advisor-project" class="text-sm font-medium">پروژه فعلی (اختیاری)</label>
          <select
            id="advisor-project"
            v-model="project"
            class="w-full h-11 rounded-xl border px-3 bg-white/80 backdrop-blur focus:ring-2 focus:ring-indigo-400 focus:outline-none"
          >
            <option>— ندارم —</option>
            <option>مجتمع مسکونی کیش</option>
            <option>هتل لوکس کیش</option>
            <option>کیش مال</option>
          </select>
        </div>
        <div class="md:col-span-2">
          <button type="submit"
                  class="h-12 w-full rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 text-white font-bold shadow hover:scale-[1.01] transition">
            دریافت پیشنهاد
          </button>
        </div>
      </form>
    </section>

    <!-- Results -->
    <section v-if="showResults" class="space-y-6">
      <h2 class="font-bold text-xl text-slate-700 flex items-center gap-2">
        <Icon name="lucide:lightbulb" class="w-5 h-5 text-sky-500" />
        پیشنهادات هوشمند
      </h2>
      <div class="grid gap-6 md:grid-cols-2">
        <!-- پیشنهاد مالک کامل -->
        <article class="rounded-3xl backdrop-blur-xl bg-white/70 border border-white/30 shadow-lg p-6 flex flex-col transition hover:shadow-xl hover:scale-[1.01]">
          <div class="flex items-center gap-3 mb-4">
            <div class="h-12 w-12 rounded-xl bg-green-100 text-green-600 grid place-items-center">
              <Icon name="lucide:home" class="w-6 h-6" />
            </div>
            <h3 class="font-semibold text-slate-700">مالک کامل یک پروژه</h3>
          </div>
          <p class="text-sm text-slate-600 flex-1">
            با سرمایه موجود، می‌توانید مالک کامل <b class="text-indigo-600">۶۰ متر</b> در پروژه
            <b>مجتمع مسکونی کیش</b> شوید و اقساط را ظرف ۴ سال بپردازید.
          </p>
          <button @click="openModal('owner')" class="mt-4 h-10 rounded-lg bg-green-500 text-white font-bold hover:bg-green-600">
            مشاهده جزئیات
          </button>
        </article>

        <!-- پیشنهاد سبد -->
        <article class="rounded-3xl backdrop-blur-xl bg-white/70 border border-white/30 shadow-lg p-6 flex flex-col transition hover:shadow-xl hover:scale-[1.01]">
          <div class="flex items-center gap-3 mb-4">
            <div class="h-12 w-12 rounded-xl bg-blue-100 text-blue-600 grid place-items-center">
              <Icon name="lucide:pie-chart" class="w-6 h-6" />
            </div>
            <h3 class="font-semibold text-slate-700">تبدیل به سبد متنوع</h3>
          </div>
          <ul class="text-sm text-slate-600 flex-1 space-y-1">
            <li>۵۰٪ در پروژه هتل لوکس (سودآوری بالا)</li>
            <li>۳۰٪ در پروژه مسکونی (رشد پایدار)</li>
            <li>۲۰٪ در اوراق نئومسکن (نقدشوندگی سریع)</li>
          </ul>
          <button @click="openModal('portfolio')" class="mt-4 h-10 rounded-lg bg-sky-500 text-white font-bold hover:bg-sky-600">
            مشاهده جزئیات
          </button>
        </article>
      </div>
    </section>

    <!-- Modals -->
    <div v-if="modal==='owner'" class="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div class="bg-white rounded-xl shadow p-6 max-w-md w-full">
        <h4 class="font-bold mb-2">جزئیات مالک کامل</h4>
        <p class="text-sm text-slate-600 mb-4">با سرمایه موجود، می‌توانید مالک کامل ۶۰ متر در پروژه مجتمع مسکونی کیش شوید.</p>
        <button @click="closeModal" class="h-10 px-5 rounded-lg bg-sky-600 text-white font-bold">بستن</button>
      </div>
    </div>

    <div v-if="modal==='portfolio'" class="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div class="bg-white rounded-xl shadow p-6 max-w-md w-full">
        <h4 class="font-bold mb-2">جزئیات سبد متنوع</h4>
        <p class="text-sm text-slate-600 mb-4">ترکیب پیشنهادی: ۵۰٪ هتل لوکس، ۳۰٪ مسکونی، ۲۰٪ اوراق نئومسکن.</p>
        <button @click="closeModal" class="h-10 px-5 rounded-lg bg-sky-600 text-white font-bold">بستن</button>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const capital = ref(null)
const project = ref('— ندارم —')
const showResults = ref(false)
const capitalError = ref(false)
const modal = ref(null)

function handleSubmit() {
  if (!capital.value || capital.value < 1_000_000) {
    capitalError.value = true
    showResults.value = false
    return
  }
  capitalError.value = false
  showResults.value = true
}

function openModal(type) {
  modal.value = type
}
function closeModal() {
  modal.value = null
}

function onEsc(e) {
  if (e.key === 'Escape') closeModal()
}

onMounted(() => window.addEventListener('keydown', onEsc))
onBeforeUnmount(() => window.removeEventListener('keydown', onEsc))
</script>


