export default defineNuxtPlugin(() => {
  const authStore = useAuthStore()
  
  // Initialize auth store on client side
  if (process.client) {
    // Check for stored authentication
    authStore.checkAuth()
  }
})
