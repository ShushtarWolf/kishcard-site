<template>
  <div class="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-purple-100">
    <div class="glass p-8 w-full max-w-2xl">
      <h2 class="text-2xl font-bold text-center mb-6">انتخاب نقش</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <!-- Resident -->
        <div class="glass p-6 hover:shadow-lg transition cursor-pointer" @click="selectRole(resident)">
          <svg-icon name="home" class="w-10 h-10 text-primary mb-4"/>
          <h3 class="text-lg font-semibold mb-2">کیشوند</h3>
          <p class="text-sm text-neutral">دسترسی کامل به خدمات شهروندی و مالی</p>
        </div>
        <!-- Tourist -->
        <div class="glass p-6 hover:shadow-lg transition cursor-pointer" @click="selectRole(tourist)">
          <svg-icon name="flight" class="w-10 h-10 text-secondary mb-4"/>
          <h3 class="text-lg font-semibold mb-2">گردشگر</h3>
          <p class="text-sm text-neutral">خدمات گردشگری و برنامه‌ریزی سفر</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import SvgIcon from "@/components/ui/SvgIcon.vue"
import { useRouter } from "vue-router"
const router = useRouter()
const selectRole = (role) => {
  localStorage.setItem("userRole", role)
  router.push("/")
}
</script>
