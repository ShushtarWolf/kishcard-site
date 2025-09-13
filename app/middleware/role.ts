export default defineNuxtRouteMiddleware((to, from) => {
  const { isAuthenticated, user } = useAuthStore()

  if (!isAuthenticated) {
    return navigateTo('/auth/login')
  }

  // Check if route requires specific role
  const requiredRole = to.meta.role as string
  if (requiredRole && user?.role !== requiredRole) {
    throw createError({
      statusCode: 403,
      statusMessage: `Access denied. ${requiredRole} role required.`
    })
  }
})
