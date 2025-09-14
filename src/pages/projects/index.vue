<template>
  <div class="p-6 space-y-8">
    <!-- Header -->
    <div class="text-center">
      <h1 class="text-3xl font-bold">پروژه‌های کیش</h1>
      <p class="text-neutral">فرصت‌های سرمایه‌گذاری و توسعه در جزیره کیش</p>
    </div>

    <!-- Projects Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <ProjectCard
        v-for="(project, i) in projects"
        :key="i"
        :title="project.title"
        :category="project.category"
        :progress="project.progress"
        :status="project.status"
        :link="`/projects/${project.id}`"
      />
    </div>
  </div>
</template>

<script setup>
import ProjectCard from "~/components/projects/ProjectCard.vue"
import { ref } from "vue"

const projects = ref([
  { id: 1, title: "ساخت هتل ساحلی", category: "گردشگری", progress: 60, status: "فعال" },
  { id: 2, title: "مرکز خرید مدرن", category: "تجاری", progress: 90, status: "نزدیک به تکمیل" },
  { id: 3, title: "کشت و صنعت آکوآپونیک", category: "کشاورزی", progress: 30, status: "قابل سرمایه‌گذاری" }
])

useHead({
  title: 'پروژه‌ها - نئومسکن',
  meta: [
    { name: 'description', content: 'فهرست پروژه‌های سرمایه‌گذاری در جزیره کیش' }
  ]
})
</script>
