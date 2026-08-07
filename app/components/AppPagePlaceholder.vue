<script setup lang="ts">
defineProps<{
  title: string
  description: string
  icon?: string
  badge?: string
}>()
</script>

<template>
  <div class="flex flex-col items-center justify-center gap-4 py-16 text-center">
    <UIcon
      v-if="icon"
      :name="icon"
      class="size-12 text-muted"
    />
    <div class="space-y-2 max-w-md">
      <h2 class="text-lg font-semibold text-highlighted">
        {{ title }}
      </h2>
      <p class="text-sm text-muted">
        {{ description }}
      </p>
    </div>
    <UBadge
      v-if="badge"
      color="neutral"
      variant="subtle"
      :label="badge"
    />
  </div>
</template>
