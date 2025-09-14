export default defineNuxtRouteMiddleware((to) => {
  const auth = useAuthStore()

  // Optional auth gate if pages still rely on 'auth' middleware
  if (to.meta.middleware === 'auth' && !auth.isAuthenticated) {
    return navigateTo('/auth/login')
  }

  // Unified role-based redirect for dashboard entry points
  const path = to.path
  const isDashboardRoot = path === '/dashboard' || path === '/'

  if (process.client && isDashboardRoot) {
    const roleFromUser = auth.user?.role
    const roleFromLocal = localStorage.getItem('neomaskan_selected_role') || localStorage.getItem('userRole')
    const finalRole = (roleFromUser || roleFromLocal) as 'resident' | 'tourist' | null

    if (finalRole === 'resident') {
      return navigateTo('/dashboard/resident')
    }
    if (finalRole === 'tourist') {
      return navigateTo('/dashboard/tourist')
    }
  }
})
