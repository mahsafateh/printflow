export default defineNuxtRouteMiddleware((to) => {
  // Individual pages can opt out with `definePageMeta({ auth: false })`.
  if (to.meta.auth === false) return

  const { loggedIn } = useUserSession()
  if (!loggedIn.value) {
    return navigateTo('/login')
  }
})
