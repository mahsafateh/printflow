<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'

const { items } = useAppNavigation()
const { user, clear: clearSession } = useUserSession()
const toast = useToast()

async function signOut() {
  try {
    // `clear()` clears the server session (via the module's built-in
    // /api/_auth/session DELETE endpoint) AND resets the client-side
    // `loggedIn`/`user` refs in one call — no manual refresh needed.
    await clearSession()
    await navigateTo('/login')
  } catch (error) {
    toast.add({
      title: 'Sign out failed',
      description: error instanceof Error ? error.message : 'Unknown error',
      color: 'error'
    })
  }
}

const userMenu = computed<DropdownMenuItem[][]>(() => [
  [
    {
      label: user.value?.email ?? '',
      type: 'label' as const
    }
  ],
  [
    {
      label: 'Sign out',
      icon: 'i-lucide-log-out',
      onSelect: signOut
    }
  ]
])
</script>

<template>
  <UDashboardGroup storage-key="printflow">
    <UDashboardSidebar
      collapsible
      resizable
      :ui="{ footer: 'border-t border-default' }"
    >
      <template #header="{ collapsed }">
        <NuxtLink
          to="/"
          class="flex items-center gap-2 min-w-0"
          :class="collapsed ? 'justify-center w-full' : ''"
        >
          <UIcon
            name="i-lucide-layers"
            class="size-5 shrink-0 text-primary"
          />
          <span
            v-if="!collapsed"
            class="font-semibold text-highlighted truncate"
          >
            PrintFlow
          </span>
        </NuxtLink>
      </template>

      <template #default="{ collapsed }">
        <UNavigationMenu
          :collapsed="collapsed"
          :items="items"
          orientation="vertical"
        />
      </template>

      <template #footer="{ collapsed }">
        <UDropdownMenu
          :items="userMenu"
          :content="{ align: 'start', side: 'top' }"
          class="w-full"
        >
          <UButton
            :avatar="user?.image
              ? { src: user.image, alt: user.name ?? user.email }
              : undefined"
            :icon="!user?.image ? 'i-lucide-user' : undefined"
            :label="collapsed ? undefined : (user?.name ?? user?.email ?? 'Account')"
            color="neutral"
            variant="ghost"
            class="w-full"
            :block="collapsed"
          />
        </UDropdownMenu>
      </template>
    </UDashboardSidebar>

    <slot />
  </UDashboardGroup>
</template>
