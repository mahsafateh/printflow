<script setup lang="ts">
definePageMeta({
  layout: false,
  auth: false
})

useHead({ title: 'Sign in' })

const route = useRoute()
const toast = useToast()
const { loggedIn, fetch: refreshSession } = useUserSession()

const isDemoLoading = ref(false)

// If someone lands here already logged in, bounce them home.
watchEffect(() => {
  if (loggedIn.value) {
    navigateTo('/')
  }
})

// Show a toast if the user got here via the OAuth error redirect.
onMounted(() => {
  if (route.query.error === 'oauth') {
    toast.add({
      title: 'Sign-in failed',
      description: 'We couldn\'t complete the Google sign-in. Please try again.',
      color: 'error'
    })
  }
})

async function signInAsDemo() {
  isDemoLoading.value = true
  try {
    await $fetch('/api/auth/demo', { method: 'POST' })
    // Re-read the session cookie the server just set — without this, the
    // client-side `loggedIn` ref is stale and the auth middleware bounces
    // us back to /login on the next navigation.
    await refreshSession()
    await navigateTo('/')
  } catch (error) {
    toast.add({
      title: 'Demo sign-in failed',
      description: error instanceof Error ? error.message : 'Unknown error',
      color: 'error'
    })
  } finally {
    isDemoLoading.value = false
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center p-6 bg-muted">
    <UCard class="w-full max-w-md">
      <template #header>
        <div class="flex items-center gap-2">
          <UIcon
            name="i-lucide-layers"
            class="size-6 text-primary"
          />
          <h1 class="text-lg font-semibold">
            PrintFlow
          </h1>
        </div>
      </template>

      <div class="space-y-4">
        <div class="space-y-1">
          <h2 class="text-xl font-semibold text-highlighted">
            Sign in
          </h2>
          <p class="text-sm text-muted">
            Track your 3D prints, filament stock, and print queue.
          </p>
        </div>

        <UButton
          to="/auth/google"
          external
          label="Sign in with Google"
          icon="i-simple-icons-google"
          color="neutral"
          variant="solid"
          size="lg"
          block
        />

        <USeparator label="or" />

        <UButton
          label="Continue as demo user"
          icon="i-lucide-user"
          color="neutral"
          variant="outline"
          size="lg"
          block
          :loading="isDemoLoading"
          @click="signInAsDemo"
        />

        <p class="text-xs text-muted text-center">
          The demo account is a shared, public sandbox. Don't put anything
          private in it.
        </p>
      </div>
    </UCard>
  </div>
</template>
