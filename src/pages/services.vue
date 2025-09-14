<template>
  <div class="p-6 space-y-8">
    <!-- Title -->
    <div class="glass p-6 rounded-2xl shadow-md text-center">
      <h1 class="text-2xl font-bold text-primary mb-2">خدمات کارت کیشوندی</h1>
      <p class="text-neutral">از میان خدمات زیر انتخاب کن و به راحتی استفاده کن.</p>
    </div>

    <!-- Financial Services -->
    <section>
      <h2 class="text-xl font-semibold mb-4">خدمات مالی</h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ServiceCard icon="credit-card" title="کیف پول" desc="مدیریت پرداخت‌ها و تراکنش‌ها"/>
        <ServiceCard icon="home" title="اقساط مسکن" desc="پیگیری و پرداخت اقساط خانه‌دار شدن"/>
        <ServiceCard icon="credit-card" title="کارت بانکی" desc="کارت متصل به حساب بانکی"/>
      </div>
    </section>

    <!-- Tourism Services -->
    <section>
      <h2 class="text-xl font-semibold mb-4">خدمات گردشگری</h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ServiceCard icon="building-office-2" title="رزرو هتل" desc="انتخاب و رزرو هتل‌های معتبر کیش"/>
        <ServiceCard icon="camera" title="تفریحات دریایی" desc="انواع تورهای دریایی و ساحلی"/>
        <ServiceCard icon="map-pin" title="نقشه گردشگری" desc="نقشه جامع جزیره کیش"/>
      </div>
    </section>

    <!-- Citizen Services -->
    <section>
      <h2 class="text-xl font-semibold mb-4">خدمات شهروندی</h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ServiceCard icon="ticket" title="کد تخفیف" desc="کدهای تخفیف ویژه مراکز خرید و رستوران‌ها"/>
        <ServiceCard icon="calendar" title="رزرو نوبت" desc="نوبت‌دهی برای خدمات دولتی و شهری"/>
        <ServiceCard icon="information-circle" title="پشتیبانی" desc="ارتباط سریع با مرکز پشتیبانی"/>
      </div>
    </section>
  </div>
</template>

<script setup>
import ServiceCard from "~/components/ui/ServiceCard.vue"

defineOptions({
  name: 'ServicesPage'
})

useHead({
  title: 'خدمات - نئومسکن',
  meta: [
    { name: 'description', content: 'مجموعه خدمات مالی، گردشگری و شهروندی کیش' }
  ]
})
</script>
