<script setup lang="ts">
useHead({ title: 'Projects' })
</script>

<template>
  <UDashboardPanel>
    <template #header>
      <UDashboardNavbar title="Print projects">
        <template #leading>
          <UDashboardSidebarCollapse />
        </template>
      </UDashboardNavbar>
    </template>

    <template #body>
      <AppPagePlaceholder
        title="Print projects"
        description="Designs and print files you reuse across jobs — separate from individual queue runs."
        icon="i-lucide-folder"
        badge="Coming in a future slice"
      />
    </template>
  </UDashboardPanel>
</template>
