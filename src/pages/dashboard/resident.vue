<template>
  <div class="p-6 space-y-6">
    <!-- Greeting -->
    <div class="glass p-6 rounded-2xl shadow-md">
      <h2 class="text-xl font-bold text-primary mb-2">خوش آمدی کیشوند عزیز 🌴</h2>
      <p class="text-neutral">اینجا می‌تونی خدمات ویژه کارت کیشوندی رو ببینی و پیگیری کنی.</p>
    </div>

    <!-- Quick Actions -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="card-action">
        <SvgIcon name="credit_card" class="icon-lg"/>
        <p>کیف پول</p>
      </div>
      <div class="card-action">
        <SvgIcon name="home" class="icon-lg"/>
        <p>اقساط مسکن</p>
      </div>
      <div class="card-action">
        <SvgIcon name="local_activity" class="icon-lg"/>
        <p>کد تخفیف</p>
      </div>
    </div>

    <!-- Progress -->
    <div class="glass p-6 rounded-2xl shadow-md">
      <h3 class="font-semibold mb-2">پیشرفت طرح خانه‌دار شدن</h3>
      <div class="w-full bg-gray-200 rounded-full h-3 mb-2">
        <div class="bg-green-500 h-3 rounded-full" style="width:60%"></div>
      </div>
      <p class="text-sm text-neutral">۶۰٪ تکمیل شده</p>
    </div>
  </div>
</template>

<script setup>
import SvgIcon from "~/components/ui/SvgIcon.vue"

useHead({
  title: 'داشبورد کیشوند - نئومسکن',
  meta: [
    { name: 'description', content: 'میانبرها و وضعیت خدمات برای کیشوند' }
  ]
})
</script>

<style scoped>
.card-action {
  /* glass */
  background: rgba(255, 255, 255, 0.15);
  border-radius: 0.75rem; /* rounded-xl */
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.3);

  /* p-6 and layout */
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  cursor: pointer;
  transition: all 150ms ease;
}
.card-action:hover {
  box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05); /* shadow-lg */
}
.icon-lg {
  color: #2563eb; /* text-primary */
  font-size: 2.25rem; /* text-4xl */
  line-height: 2.5rem;
  margin-bottom: 0.5rem; /* mb-2 */
}
</style>
