<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui'
import type { PrinterView } from '../../stores/printers'

const props = defineProps<{
  printer?: PrinterView | null
}>()

const open = defineModel<boolean>('open', { default: false })

const store = usePrintersStore()
const toast = useToast()

const isEdit = computed(() => !!props.printer)

const state = reactive<Partial<PrinterInput>>({
  name: undefined,
  model: undefined,
  notes: undefined
})

// Re-hydrate the form whenever the modal opens, so switching between "Add"
// and "Edit an existing printer" doesn't leak state between openings.
watchEffect(() => {
  if (open.value) {
    state.name = props.printer?.name ?? undefined
    state.model = props.printer?.model ?? undefined
    state.notes = props.printer?.notes ?? undefined
  }
})

async function onSubmit(event: FormSubmitEvent<PrinterInput>) {
  try {
    if (isEdit.value && props.printer) {
      await store.updatePrinter(props.printer.id, event.data)
      toast.add({ title: 'Printer updated', color: 'success' })
    } else {
      await store.createPrinter(event.data)
      toast.add({ title: 'Printer added', color: 'success' })
    }
    open.value = false
  } catch (error) {
    toast.add({
      title: isEdit.value ? 'Failed to update printer' : 'Failed to add printer',
      description: error instanceof Error ? error.message : 'Unknown error',
      color: 'error'
    })
  }
}
</script>

<template>
  <UModal
    v-model:open="open"
    :title="isEdit ? 'Edit printer' : 'Add printer'"
    :description="isEdit
      ? 'Update this printer\'s details.'
      : 'Register a printer so you can assign it to print jobs.'"
  >
    <template #body>
      <UForm
        :schema="printerSchema"
        :state="state"
        class="space-y-4"
        @submit="onSubmit"
      >
        <UFormField
          label="Name"
          name="name"
          required
        >
          <UInput
            v-model="state.name"
            placeholder="e.g. Workshop Ender 3"
            class="w-full"
          />
        </UFormField>

        <UFormField
          label="Model"
          name="model"
        >
          <UInput
            v-model="state.model"
            placeholder="e.g. Creality Ender 3 V2"
            class="w-full"
          />
        </UFormField>

        <UFormField
          label="Notes"
          name="notes"
        >
          <UTextarea
            v-model="state.notes"
            placeholder="Anything worth remembering about this printer"
            class="w-full"
          />
        </UFormField>

        <div class="flex justify-end gap-2">
          <UButton
            label="Cancel"
            color="neutral"
            variant="ghost"
            @click="open = false"
          />
          <UButton
            :label="isEdit ? 'Save changes' : 'Add printer'"
            type="submit"
          />
        </div>
      </UForm>
    </template>
  </UModal>
</template>
