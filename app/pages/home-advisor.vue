<template>
  <main class="max-w-6xl mx-auto p-6 space-y-6" dir="rtl" aria-labelledby="home-advisor-title">
    <!-- Header -->
    <header>
      <h1 id="home-advisor-title" class="text-2xl font-bold text-slate-800">برنامه‌ریزی هوشمند خانه‌دار شدن</h1>
      <p class="text-slate-500 mt-1">بودجه و توان پرداخت خود را وارد کنید تا بهترین مسیر خانه‌دار شدن را دریافت کنید</p>
    </header>

    <!-- Form -->
    <section aria-label="home-advisor-form">
      <form class="bg-white rounded-2xl border shadow p-6 space-y-4">
        <div class="grid md:grid-cols-2 gap-4">
          <div>
            <label for="initialBudget" class="block text-sm font-medium text-slate-700">بودجه اولیه (ریال)</label>
            <input id="initialBudget" type="number" inputmode="numeric" class="w-full h-11 rounded-lg border px-3 focus:outline-none focus:ring-2 focus:ring-sky-500" placeholder="مثلاً ۱,۰۰۰,۰۰۰,۰۰۰" />
          </div>
          <div>
            <label for="monthly" class="block text-sm font-medium text-slate-700">توان پرداخت ماهانه (ریال)</label>
            <input id="monthly" type="number" inputmode="numeric" class="w-full h-11 rounded-lg border px-3 focus:outline-none focus:ring-2 focus:ring-sky-500" placeholder="مثلاً ۳۰,۰۰۰,۰۰۰" />
          </div>
        </div>
        <button type="button" class="h-11 w-full rounded-lg bg-sky-600 text-white font-bold hover:bg-sky-700">دریافت برنامه پیشنهادی</button>
      </form>
    </section>

    <!-- Results (demo) -->
    <section aria-label="home-advisor-results" class="space-y-4">
      <h2 class="text-lg font-bold text-slate-800">پیشنهادات برنامه‌ریزی</h2>
      <div class="grid gap-6 md:grid-cols-2">
        <!-- Card 1 -->
        <article class="bg-white rounded-2xl border shadow p-6 flex flex-col">
          <div class="flex items-center gap-3 mb-4">
            <div class="h-10 w-10 rounded-lg bg-green-100 text-green-600 grid place-items-center">🏡</div>
            <h3 class="font-semibold text-slate-700">خانه‌دار شدن طی ۴ سال</h3>
          </div>
          <p class="text-sm text-slate-600 flex-1">
            با پرداخت ماهانه ۳۰ میلیون و سرمایه اولیه، می‌توانید ۵۰ متر در پروژه «مجتمع مسکونی کیش» بخرید. اجاره دریافتی از واحد به اقساط اضافه می‌شود و زمان خانه‌دار شدن شما را کوتاه‌تر می‌کند.
          </p>
          <button class="mt-4 h-11 min-h-[44px] rounded-lg bg-green-600 text-white font-bold hover:bg-green-700">مشاهده جزئیات</button>
        </article>

        <!-- Card 2 -->
        <article class="bg-white rounded-2xl border shadow p-6 flex flex-col">
          <div class="flex items-center gap-3 mb-4">
            <div class="h-10 w-10 rounded-lg bg-blue-100 text-blue-600 grid place-items-center">📈</div>
            <h3 class="font-semibold text-slate-700">خانه‌دار شدن ترکیبی</h3>
          </div>
          <ul class="text-sm text-slate-600 flex-1 space-y-1">
            <li>۳۰٪ سرمایه اولیه → اوراق نئومسکن (کمک به اقساط)</li>
            <li>۷۰٪ → خرید متراژ پروژه مسکونی</li>
            <li>سود اجاره و اوراق → بازپرداخت سریع‌تر</li>
          </ul>
          <button class="mt-4 h-11 min-h-[44px] rounded-lg bg-blue-600 text-white font-bold hover:bg-blue-700">مشاهده جزئیات</button>
        </article>
      </div>
    </section>
  </main>
</template>

<script setup>
// Demo-only static page (no logic yet)
</script>


