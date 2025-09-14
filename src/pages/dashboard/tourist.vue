<template>
  <div class="p-6 space-y-6">
    <!-- Greeting -->
    <div class="glass p-6 rounded-2xl shadow-md">
      <h2 class="text-xl font-bold text-primary mb-2">خوش آمدی گردشگر 🌊</h2>
      <p class="text-neutral">اینجا خدمات و پیشنهادهای ویژه برای سفر به کیش رو پیدا می‌کنی.</p>
    </div>

    <!-- Quick Actions -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="card-action">
        <SvgIcon name="hotel" class="icon-lg"/>
        <p>رزرو هتل</p>
      </div>
      <div class="card-action">
        <SvgIcon name="directions_boat" class="icon-lg"/>
        <p>تفریحات دریایی</p>
      </div>
      <div class="card-action">
        <SvgIcon name="map" class="icon-lg"/>
        <p>نقشه گردشگری</p>
      </div>
    </div>

    <!-- AI Assistant -->
    <div class="glass p-6 rounded-2xl shadow-md">
      <h3 class="font-semibold mb-2">دستیار هوشمند سفر</h3>
      <p class="text-sm text-neutral mb-3">برنامه سفر اختصاصی خودت رو با کمک هوش مصنوعی بساز.</p>
      <UButton to="/tour/ai-planner" color="primary" size="md" class="rounded-md">شروع کن</UButton>
    </div>
  </div>
</template>

<script setup>
import SvgIcon from "~/components/ui/SvgIcon.vue"

useHead({
  title: 'داشبورد گردشگر - نئومسکن',
  meta: [
    { name: 'description', content: 'میانبرها و پیشنهادهای سفر برای گردشگر' }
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
