<script setup lang="ts">
useHead({ title: 'Printers' })
</script>

<template>
  <UDashboardPanel>
    <template #header>
      <UDashboardNavbar title="Printers">
        <template #leading>
          <UDashboardSidebarCollapse />
        </template>
      </UDashboardNavbar>
    </template>

    <template #body>
      <AppPagePlaceholder
        title="Printers"
        description="Manage your machines — name, model, and notes — and assign them when starting a print job."
        icon="i-lucide-printer"
      />
    </template>
  </UDashboardPanel>
</template>
