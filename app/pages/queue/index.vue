<script setup lang="ts">
useHead({ title: 'Queue' })
</script>

<template>
  <UDashboardPanel>
    <template #header>
      <UDashboardNavbar title="Print queue">
        <template #leading>
          <UDashboardSidebarCollapse />
        </template>
      </UDashboardNavbar>
    </template>

    <template #body>
      <AppPagePlaceholder
        title="Print queue"
        description="Queued, printing, succeeded, and failed jobs will appear here with status transitions and filament consumption."
        icon="i-lucide-list-ordered"
        badge="Coming in a future slice"
      />
    </template>
  </UDashboardPanel>
</template>
