<template>
  <div class="p-6 space-y-8">
    <!-- Welcome Card -->
    <div class="glass p-6 rounded-2xl shadow-md text-center">
      <h1 class="text-2xl font-bold">سلام {{ roleText }} عزیز 👋</h1>
      <p class="text-neutral">به داشبورد کارت کیشوندی خوش آمدید</p>
    </div>

    <!-- Quick Stats -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <StatCard icon="account_balance_wallet" title="کیف پول" value="۲,۴۵۰,۰۰۰ ریال" link="/wallet"/>
      <StatCard icon="event" title="رزروها" value="۳ مورد" link="/reservations"/>
      <StatCard icon="work" title="پروژه‌ها" value="۵ پروژه" link="/projects"/>
      <StatCard icon="notifications" title="اعلان‌ها" value="۲ جدید" link="/notifications"/>
    </div>

    <!-- Recent Activity -->
    <div class="glass p-6 rounded-2xl shadow-md">
      <h2 class="text-xl font-semibold mb-4">فعالیت‌های اخیر</h2>
      <ul class="space-y-4">
        <ActivityItem icon="arrow_downward" text="واریز به کیف پول" time="امروز"/>
        <ActivityItem icon="restaurant" text="رزرو رستوران" time="دیروز"/>
        <ActivityItem icon="directions_boat" text="تمدید گواهینامه قایق" time="۳ روز پیش"/>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { useAuthStore } from "~/store/auth"
import StatCard from "~/components/ui/StatCard.vue"
import ActivityItem from "~/components/ui/ActivityItem.vue"

const auth = useAuthStore()
const roleText = auth.role === "resident" ? "کیشوند" : "گردشگر"

useHead({
  title: 'داشبورد - نئومسکن',
  meta: [
    { name: 'description', content: 'نمای کلی فعالیت‌ها و میانبرهای کارت کیشوندی' }
  ]
})
</script>
