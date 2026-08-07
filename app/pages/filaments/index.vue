<script setup lang="ts">
useHead({ title: 'Filaments' })
</script>

<template>
  <UDashboardPanel>
    <template #header>
      <UDashboardNavbar title="Filament spools">
        <template #leading>
          <UDashboardSidebarCollapse />
        </template>
      </UDashboardNavbar>
    </template>

    <template #body>
      <AppPagePlaceholder
        title="Filament inventory"
        description="Track material, color, and remaining weight in grams — with low-stock alerts as spools run down."
        icon="i-lucide-cylinder"
        badge="Coming in a future slice"
      />
    </template>
  </UDashboardPanel>
</template>
