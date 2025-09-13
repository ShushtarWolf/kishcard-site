<template>
  <div class="flex flex-col min-h-screen">
    <!-- Header -->
    <header class="glass flex items-center justify-between px-6 py-3 shadow-sm">
      <!-- Logo -->
      <div class="flex items-center space-x-3">
        <img src="/logo-virakish.png" alt="ویرا کیش" class="h-10 w-auto"/>
        <span class="font-bold text-lg text-primary">کارت کیشوندی</span>
      </div>

      <!-- Navigation -->
      <nav class="hidden md:flex space-x-6 text-neutral">
        <NuxtLink to="/" class="hover:text-primary transition">خانه</NuxtLink>
        <NuxtLink to="/services" class="hover:text-primary transition">خدمات</NuxtLink>
        <NuxtLink to="/projects" class="hover:text-primary transition">پروژه‌ها</NuxtLink>
        <NuxtLink to="/contact" class="hover:text-primary transition">ارتباط</NuxtLink>
      </nav>

      <!-- Actions -->
      <div class="flex items-center space-x-4">
        <!-- Role switch -->
        <select
          v-model="role"
          @change="switchRole"
          class="glass px-3 py-1 rounded-md border border-white/20 text-sm focus:outline-none"
        >
          <option value="resident">کیشوند</option>
          <option value="tourist">گردشگر</option>
        </select>

        <!-- Language -->
        <button @click="toggleLang" class="btn-secondary text-sm px-3 py-1 rounded-md">FA | EN</button>
      </div>
    </header>

    <!-- Page Content -->
    <main class="flex-1">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="glass mt-10 px-6 py-6 text-center text-sm text-neutral">
      <div class="flex flex-col md:flex-row items-center justify-between">
        <p class="mb-3 md:mb-0">© 2025 ویرا کیش - تمامی حقوق محفوظ است</p>
        <div class="flex space-x-6">
          <NuxtLink to="/privacy" class="hover:text-primary">حریم خصوصی</NuxtLink>
          <NuxtLink to="/terms" class="hover:text-primary">شرایط استفاده</NuxtLink>
          <NuxtLink to="/faq" class="hover:text-primary">سوالات متداول</NuxtLink>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref } from "vue"
import { useRouter } from "vue-router"

const router = useRouter()
const role = ref(localStorage.getItem("userRole") || "resident")

const switchRole = () => {
  localStorage.setItem("userRole", role.value)
  router.push("/")
}

const toggleLang = () => {
  const lang = localStorage.getItem("lang") === "fa" ? "en" : "fa"
  localStorage.setItem("lang", lang)
  location.reload()
}
</script>
