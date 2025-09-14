export default defineNuxtRouteMiddleware((to) => {
  if (!process.client) return

  // Funnel users from entry points to their role dashboards
  const shouldRedirect =
    to.path === '/' ||
    to.path === '/home' ||
    to.path === '/role' ||
    to.path === '/dashboard'

  if (!shouldRedirect) return

  const selectedRole =
    localStorage.getItem('neomaskan_selected_role') ||
    localStorage.getItem('userRole')

  if (selectedRole === 'resident') {
    return navigateTo('/dashboard/resident')
  }
  if (selectedRole === 'tourist') {
    return navigateTo('/dashboard/tourist')
  }
})


