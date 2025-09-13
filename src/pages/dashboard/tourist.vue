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
      <NuxtLink to="/tour/ai-planner" class="btn-primary px-4 py-2 rounded-md">شروع کن</NuxtLink>
    </div>
  </div>
</template>

<script setup>
import SvgIcon from "~/components/ui/SvgIcon.vue"
</script>

<style scoped>
.card-action {
  @apply glass p-6 rounded-xl flex flex-col items-center justify-center text-center cursor-pointer hover:shadow-lg transition;
}
.icon-lg {
  @apply text-primary text-4xl mb-2;
}
</style>
