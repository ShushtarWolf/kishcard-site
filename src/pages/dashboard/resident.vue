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
</script>

<style scoped>
.card-action {
  @apply glass p-6 rounded-xl flex flex-col items-center justify-center text-center cursor-pointer hover:shadow-lg transition;
}
.icon-lg {
  @apply text-primary text-4xl mb-2;
}
</style>
