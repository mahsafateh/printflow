<script setup lang="ts">
useHead({ title: 'Dashboard' })
</script>

<template>
  <UDashboardPanel>
    <template #header>
      <UDashboardNavbar title="Dashboard">
        <template #leading>
          <UDashboardSidebarCollapse />
        </template>
        <template #right>
          <UColorModeButton />
        </template>
      </UDashboardNavbar>
    </template>

    <template #body>
      <AppPagePlaceholder
        title="Stats dashboard"
        description="Total print hours, failure rate, and most-used filament will live here once CRUD and queue flows are wired up."
        icon="i-lucide-chart-column"
        badge="Coming in a future slice"
      />
    </template>
  </UDashboardPanel>
</template>
