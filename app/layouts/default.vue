<script setup lang="ts">
const { items } = useAppNavigation()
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
        <UButton
          :icon="collapsed ? 'i-lucide-user' : undefined"
          :label="collapsed ? undefined : 'Sign in (soon)'"
          color="neutral"
          variant="ghost"
          class="w-full"
          :block="collapsed"
          disabled
        />
      </template>
    </UDashboardSidebar>

    <slot />
  </UDashboardGroup>
</template>
