<template>
  <UApp :toaster="toaster">
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>

<script setup lang="ts">
const toaster = { 
  position: 'top-right' as const,
  duration: 5000
}
</script>
