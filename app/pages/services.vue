<template>
  <div class="space-y-8">
    <!-- Hero Wrapper (non-destructive) -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 class="text-2xl font-extrabold text-sky-700">راهنمای جامع خدمات کارت کیشوندی</h1>
      <p class="text-slate-600 mt-2">دسترسی سریع به همه خدمات سرمایه‌گذاری، شهری، گردشگری و مالی در جزیره کیش</p>
    </section>
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div>
        <h1 class="text-3xl font-bold text-gray-900 dark:text-white">
          {{ $t('navigation.services') }}
        </h1>
        <p class="text-gray-600 dark:text-gray-400 mt-2">
          دسترسی به تمام خدمات شهری و جزیره کیش
        </p>
      </div>
    </div>

    <!-- Services Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <!-- Municipal Services -->
      <UCard class="glass-card hover:shadow-lg transition-shadow cursor-pointer" @click="navigateTo('/reservations')">
        <div class="flex items-center space-x-4 rtl:space-x-reverse">
          <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
            <SvgIcon name="building-office" :size="24" class="text-blue-600 dark:text-blue-400" />
          </div>
          <div class="flex-1">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              خدمات شهری
            </h3>
            <p class="text-sm text-gray-600 dark:text-gray-400">
              دسترسی به خدمات شهرداری و ادارات دولتی
            </p>
          </div>
        </div>
      </UCard>

      <!-- Transportation -->
      <UCard class="glass-card hover:shadow-lg transition-shadow cursor-pointer" @click="navigateTo('/reservations')">
        <div class="flex items-center space-x-4 rtl:space-x-reverse">
          <div class="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
            <SvgIcon name="map-pin" :size="24" class="text-green-600 dark:text-green-400" />
          </div>
          <div class="flex-1">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              حمل و نقل
            </h3>
            <p class="text-sm text-gray-600 dark:text-gray-400">
              رزرو تاکسی، اتوبوس و خدمات حمل و نقل
            </p>
          </div>
        </div>
      </UCard>

      <!-- Healthcare -->
      <UCard class="glass-card hover:shadow-lg transition-shadow cursor-pointer" @click="navigateTo('/reservations')">
        <div class="flex items-center space-x-4 rtl:space-x-reverse">
          <div class="w-12 h-12 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center">
            <SvgIcon name="heart" :size="24" class="text-red-600 dark:text-red-400" />
          </div>
          <div class="flex-1">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              خدمات بهداشتی
            </h3>
            <p class="text-sm text-gray-600 dark:text-gray-400">
              رزرو نوبت پزشک و دسترسی به مراکز درمانی
            </p>
          </div>
        </div>
      </UCard>

      <!-- Education -->
      <UCard class="glass-card hover:shadow-lg transition-shadow cursor-pointer" @click="navigateTo('/reservations')">
        <div class="flex items-center space-x-4 rtl:space-x-reverse">
          <div class="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
            <SvgIcon name="academic-cap" :size="24" class="text-purple-600 dark:text-purple-400" />
          </div>
          <div class="flex-1">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              خدمات آموزشی
            </h3>
            <p class="text-sm text-gray-600 dark:text-gray-400">
              ثبت نام در مدارس و مراکز آموزشی
            </p>
          </div>
        </div>
      </UCard>

      <!-- Utilities -->
      <UCard class="glass-card hover:shadow-lg transition-shadow cursor-pointer" @click="navigateTo('/reservations')">
        <div class="flex items-center space-x-4 rtl:space-x-reverse">
          <div class="w-12 h-12 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
            <SvgIcon name="bolt" :size="24" class="text-yellow-600 dark:text-yellow-400" />
          </div>
          <div class="flex-1">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              خدمات رفاهی
            </h3>
            <p class="text-sm text-gray-600 dark:text-gray-400">
              پرداخت قبوض آب، برق و گاز
            </p>
          </div>
        </div>
      </UCard>

      <!-- Tourism Services -->
      <UCard class="glass-card hover:shadow-lg transition-shadow cursor-pointer" @click="navigateTo('/reservations')">
        <div class="flex items-center space-x-4 rtl:space-x-reverse">
          <div class="w-12 h-12 bg-teal-100 dark:bg-teal-900 rounded-lg flex items-center justify-center">
            <SvgIcon name="camera" :size="24" class="text-teal-600 dark:text-teal-400" />
          </div>
          <div class="flex-1">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              خدمات گردشگری
            </h3>
            <p class="text-sm text-gray-600 dark:text-gray-400">
              رزرو جاذبه‌ها، هتل‌ها و رستوران‌ها
            </p>
          </div>
        </div>
      </UCard>

      <!-- Financial Services -->
      <UCard class="glass-card hover:shadow-lg transition-shadow cursor-pointer" @click="navigateTo('/wallet')">
        <div class="flex items-center space-x-4 rtl:space-x-reverse">
          <div class="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center">
            <SvgIcon name="credit-card" :size="24" class="text-indigo-600 dark:text-indigo-400" />
          </div>
          <div class="flex-1">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              خدمات مالی
            </h3>
            <p class="text-sm text-gray-600 dark:text-gray-400">
              کیف پول دیجیتال و خدمات بانکی
            </p>
          </div>
        </div>
      </UCard>

      <!-- Emergency Services -->
      <UCard class="glass-card hover:shadow-lg transition-shadow cursor-pointer" @click="navigateTo('/reservations')">
        <div class="flex items-center space-x-4 rtl:space-x-reverse">
          <div class="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center">
            <SvgIcon name="exclamation-triangle" :size="24" class="text-orange-600 dark:text-orange-400" />
          </div>
          <div class="flex-1">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              خدمات اضطراری
            </h3>
            <p class="text-sm text-gray-600 dark:text-gray-400">
              تماس با پلیس، آتش‌نشانی و اورژانس
            </p>
          </div>
        </div>
      </UCard>

      <!-- Business Services -->
      <UCard class="glass-card hover:shadow-lg transition-shadow cursor-pointer" @click="navigateTo('/reservations')">
        <div class="flex items-center space-x-4 rtl:space-x-reverse">
          <div class="w-12 h-12 bg-pink-100 dark:bg-pink-900 rounded-lg flex items-center justify-center">
            <SvgIcon name="briefcase" :size="24" class="text-pink-600 dark:text-pink-400" />
          </div>
          <div class="flex-1">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              خدمات تجاری
            </h3>
            <p class="text-sm text-gray-600 dark:text-gray-400">
              ثبت شرکت و مجوزات کسب و کار
            </p>
          </div>
        </div>
      </UCard>
    </div>

    <!-- Quick Actions -->
    <UCard class="glass-card">
      <template #header>
        <h2 class="text-xl font-semibold">اقدامات سریع</h2>
      </template>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <UButton
          color="blue"
          class="glass-button-primary"
          variant="outline"
          block
          @click="navigateTo('/reservations')"
        >
          <SvgIcon name="calendar" :size="16" class="mr-2" />
          رزرو خدمات
        </UButton>

        <UButton
          color="green"
          class="glass-button-success"
          variant="outline"
          block
          @click="navigateTo('/coupons')"
        >
          <SvgIcon name="ticket" :size="16" class="mr-2" />
          کوپن‌های تخفیف
        </UButton>

        <UButton
          color="purple"
          class="glass-button-primary"
          variant="outline"
          block
          @click="navigateTo('/wallet')"
        >
          <SvgIcon name="credit-card" :size="16" class="mr-2" />
          کیف پول
        </UButton>

        <UButton
          color="orange"
          class="glass-button-warning"
          variant="outline"
          block
          @click="navigateTo('/jobs')"
        >
          <SvgIcon name="briefcase" :size="16" class="mr-2" />
          فرصت‌های شغلی
        </UButton>
      </div>
    </UCard>

    <!-- Contact Information -->
    <UCard class="glass-card">
      <template #header>
        <h2 class="text-xl font-semibold">اطلاعات تماس</h2>
      </template>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 class="font-semibold text-gray-900 dark:text-white mb-3">شهرداری کیش</h3>
          <div class="space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <p>تلفن: 076-4444-4444</p>
            <p>ایمیل: info@kish.ir</p>
            <p>آدرس: جزیره کیش، خیابان فردوسی</p>
          </div>
        </div>

        <div>
          <h3 class="font-semibold text-gray-900 dark:text-white mb-3">پشتیبانی فنی</h3>
          <div class="space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <p>تلفن: 076-4444-5555</p>
            <p>ایمیل: support@neomaskan.ir</p>
            <p>ساعات کاری: 8:00 - 18:00</p>
          </div>
        </div>
      </div>
    </UCard>
    
    <!-- راهنمای خدمات (Appended) -->
    <section class="space-y-6" aria-labelledby="services-guide-title">
      <header>
        <h2 id="services-guide-title" class="text-2xl font-bold text-slate-800">راهنمای خدمات</h2>
        <p class="text-slate-500 mt-1">آخرین آدرس‌ها و مدارک مورد نیاز خدمات رسمی جزیره کیش</p>
      </header>

      <div class="bg-white rounded-2xl shadow p-6">
        <h3 class="text-lg font-bold text-slate-800 mb-4">پرسش هوشمند</h3>
        <div class="flex items-center gap-3">
          <input type="text" class="flex-1 h-11 rounded-lg border px-3 focus:outline-none focus:ring-2 focus:ring-sky-500" placeholder="سوال خود را بپرسید... (مثلاً تمدید گواهینامه قایق)" />
          <button class="h-11 px-4 rounded-lg bg-sky-600 text-white font-bold hover:bg-sky-700">پرسیدن</button>
        </div>
        <div class="mt-4 rounded-lg border bg-slate-50 p-4 text-slate-700">
          <p>برای تمدید گواهینامه قایق باید به مرکز دریانوردی کیش، بلوار ساحل، پلاک ۱۲ مراجعه کنید.</p>
          <p class="mt-2 text-sm"><span class="font-semibold">مدارک:</span> اصل کارت ملی، ۲ قطعه عکس، گواهی سلامت</p>
        </div>
      </div>

      <div class="space-y-3">
        <h3 class="text-lg font-bold text-slate-800">دسته‌بندی خدمات</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <article class="bg-white rounded-2xl shadow p-6 flex flex-col">
            <div class="text-2xl">⚓</div>
            <h4 class="mt-2 font-semibold text-slate-700">خدمات دریایی</h4>
            <p class="text-sm text-slate-600 flex-1">تمدید گواهینامه قایق، ثبت شناور</p>
            <button class="mt-4 h-11 min-h-[44px] rounded-lg border px-4 hover:bg-slate-50">مشاهده</button>
          </article>

          <article class="bg-white rounded-2xl shadow p-6 flex flex-col">
            <div class="text-2xl">🏛️</div>
            <h4 class="mt-2 font-semibold text-slate-700">خدمات شهری و دولتی</h4>
            <p class="text-sm text-slate-600 flex-1">شهرداری، گذرنامه، گواهینامه رانندگی</p>
            <button class="mt-4 h-11 min-h-[44px] rounded-lg border px-4 hover:bg-slate-50">مشاهده</button>
          </article>

          <article class="bg-white rounded-2xl shadow p-6 flex flex-col">
            <div class="text-2xl">💳</div>
            <h4 class="mt-2 font-semibold text-slate-700">خدمات مالی و بانکی</h4>
            <p class="text-sm text-slate-600 flex-1">بانک‌ها، صرافی‌ها</p>
            <button class="mt-4 h-11 min-h-[44px] rounded-lg border px-4 hover:bg-slate-50">مشاهده</button>
          </article>

          <article class="bg-white rounded-2xl shadow p-6 flex flex-col">
            <div class="text-2xl">⚖️</div>
            <h4 class="mt-2 font-semibold text-slate-700">خدمات قضایی و حقوقی</h4>
            <p class="text-sm text-slate-600 flex-1">دادگاه‌ها، ثبت اسناد، دفترخانه‌ها</p>
            <button class="mt-4 h-11 min-h-[44px] rounded-lg border px-4 hover:bg-slate-50">مشاهده</button>
          </article>

          <article class="bg-white rounded-2xl shadow p-6 flex flex-col">
            <div class="text-2xl">🏥</div>
            <h4 class="mt-2 font-semibold text-slate-700">خدمات بهداشتی و درمانی</h4>
            <p class="text-sm text-slate-600 flex-1">بیمارستان‌ها، درمانگاه‌ها، داروخانه‌ها</p>
            <button class="mt-4 h-11 min-h-[44px] rounded-lg border px-4 hover:bg-slate-50">مشاهده</button>
          </article>

          <article class="bg-white rounded-2xl shadow p-6 flex flex-col">
            <div class="text-2xl">🍴</div>
            <h4 class="mt-2 font-semibold text-slate-700">کسب‌وکارها و اصناف</h4>
            <p class="text-sm text-slate-600 flex-1">هایپرمارکت، رستوران‌ها، فروشگاه‌ها</p>
            <button class="mt-4 h-11 min-h-[44px] rounded-lg border px-4 hover:bg-slate-50">مشاهده</button>
          </article>
        </div>
      </div>
    </section>

    <!-- New Services Grid (Appended below existing content) -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12" aria-label="kish-services-grid">
      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <!-- 1. سرمایه‌گذاری و مسکن -->
        <article class="bg-white rounded-2xl shadow p-6 hover:shadow-md transition flex flex-col items-start cursor-pointer" @click="navigateTo('/projects')">
          <div class="h-12 w-12 rounded-xl bg-indigo-100 text-indigo-600 grid place-items-center text-xl">🏗️</div>
          <h3 class="mt-3 font-bold text-slate-800">سرمایه‌گذاری و مسکن</h3>
          <p class="text-sm text-slate-600 mt-1">مرور پروژه‌ها و فرصت‌های سرمایه‌گذاری</p>
        </article>

        <!-- 2. کیف پول و مالی -->
        <article class="bg-white rounded-2xl shadow p-6 hover:shadow-md transition flex flex-col items-start cursor-pointer" @click="navigateTo('/wallet')">
          <div class="h-12 w-12 rounded-xl bg-blue-100 text-blue-600 grid place-items-center text-xl">💳</div>
          <h3 class="mt-3 font-bold text-slate-800">کیف پول و مالی</h3>
          <p class="text-sm text-slate-600 mt-1">مدیریت موجودی و تراکنش‌ها</p>
        </article>

        <!-- 3. خدمات شهری و دولتی -->
        <article class="bg-white rounded-2xl shadow p-6 hover:shadow-md transition flex flex-col items-start cursor-pointer" @click="navigateTo('/services/guide')">
          <div class="h-12 w-12 rounded-xl bg-emerald-100 text-emerald-600 grid place-items-center text-xl">🏛️</div>
          <h3 class="mt-3 font-bold text-slate-800">خدمات شهری و دولتی</h3>
          <p class="text-sm text-slate-600 mt-1">نشانی‌ها و مدارک موردنیاز</p>
        </article>

        <!-- 4. گردشگری و سفر -->
        <article class="bg-white rounded-2xl shadow p-6 hover:shadow-md transition flex flex-col items-start cursor-pointer" @click="navigateTo('/travel')">
          <div class="h-12 w-12 rounded-xl bg-teal-100 text-teal-600 grid place-items-center text-xl">🏝️</div>
          <h3 class="mt-3 font-bold text-slate-800">گردشگری و سفر</h3>
          <p class="text-sm text-slate-600 mt-1">برنامه‌ریزی سفر و رزرو جاذبه‌ها</p>
        </article>

        <!-- 5. سلامت و درمان -->
        <article class="bg-white rounded-2xl shadow p-6 hover:shadow-md transition flex flex-col items-start cursor-pointer" @click="navigateTo('/health')">
          <div class="h-12 w-12 rounded-xl bg-rose-100 text-rose-600 grid place-items-center text-xl">🏥</div>
          <h3 class="mt-3 font-bold text-slate-800">سلامت و درمان</h3>
          <p class="text-sm text-slate-600 mt-1">نوبت‌دهی و مراکز درمانی</p>
        </article>

        <!-- 6. قضایی و حقوقی -->
        <article class="bg-white rounded-2xl shadow p-6 hover:shadow-md transition flex flex-col items-start cursor-pointer" @click="navigateTo('/legal')">
          <div class="h-12 w-12 rounded-xl bg-amber-100 text-amber-600 grid place-items-center text-xl">⚖️</div>
          <h3 class="mt-3 font-bold text-slate-800">قضایی و حقوقی</h3>
          <p class="text-sm text-slate-600 mt-1">دادگاه‌ها، ثبت اسناد و دفترخانه‌ها</p>
        </article>

        <!-- 7. کسب‌وکار و اشتغال -->
        <article class="bg-white rounded-2xl shadow p-6 hover:shadow-md transition flex flex-col items-start cursor-pointer" @click="navigateTo('/jobs')">
          <div class="h-12 w-12 rounded-xl bg-fuchsia-100 text-fuchsia-600 grid place-items-center text-xl">🛍️</div>
          <h3 class="mt-3 font-bold text-slate-800">کسب‌وکار و اشتغال</h3>
          <p class="text-sm text-slate-600 mt-1">فرصت‌های شغلی و مجوزها</p>
        </article>

        <!-- 8. پروفایل و پشتیبانی -->
        <article class="bg-white rounded-2xl shadow p-6 hover:shadow-md transition flex flex-col items-start cursor-pointer" @click="navigateTo('/profile')">
          <div class="h-12 w-12 rounded-xl bg-slate-200 text-slate-700 grid place-items-center text-xl">👤</div>
          <h3 class="mt-3 font-bold text-slate-800">پروفایل و پشتیبانی</h3>
          <p class="text-sm text-slate-600 mt-1">مدیریت حساب و تیکت‌های پشتیبانی</p>
        </article>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
// Set page metadata
definePageMeta({
  middleware: 'auth'
})

// Set page title
useHead({
  title: 'خدمات - نئومسکن'
})
</script>
