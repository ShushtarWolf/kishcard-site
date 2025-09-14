export default defineNuxtRouteMiddleware((to) => {
  if (!process.client) return

  // Only apply on root or role selection pages to funnel users
  const shouldRedirect = to.path === '/' || to.path === '/home' || to.path === '/role'
  if (!shouldRedirect) return

  const selectedRole = localStorage.getItem('neomaskan_selected_role') || localStorage.getItem('userRole')

  if (selectedRole === 'resident') {
    return navigateTo('/dashboard/resident')
  }
  if (selectedRole === 'tourist') {
    return navigateTo('/dashboard/tourist')
  }
})


