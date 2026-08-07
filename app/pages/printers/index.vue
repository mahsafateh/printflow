<script setup lang="ts">
import { h, resolveComponent } from 'vue'
import type { TableColumn, DropdownMenuItem } from '@nuxt/ui'
import type { PrinterView } from '../../stores/printers'

useHead({ title: 'Printers' })

const store = usePrintersStore()
const toast = useToast()

const isFormModalOpen = ref(false)
const editingPrinter = ref<PrinterView | null>(null)

const deleteTarget = ref<PrinterView | null>(null)
const isDeleteConfirmOpen = computed({
  get: () => !!deleteTarget.value,
  set: (v) => { if (!v) deleteTarget.value = null }
})
const isDeleting = ref(false)

await store.fetchPrinters()

function openAddModal() {
  editingPrinter.value = null
  isFormModalOpen.value = true
}

function openEditModal(printer: PrinterView) {
  editingPrinter.value = printer
  isFormModalOpen.value = true
}

function confirmDelete(printer: PrinterView) {
  deleteTarget.value = printer
}

async function handleDelete() {
  if (!deleteTarget.value) return
  isDeleting.value = true
  try {
    await store.deletePrinter(deleteTarget.value.id)
    toast.add({ title: 'Printer deleted', color: 'success' })
    deleteTarget.value = null
  } catch (error) {
    toast.add({
      title: 'Failed to delete printer',
      description: error instanceof Error ? error.message : 'Unknown error',
      color: 'error'
    })
  } finally {
    isDeleting.value = false
  }
}

function getRowActions(printer: PrinterView): DropdownMenuItem[] {
  return [
    {
      label: 'Edit',
      icon: 'i-lucide-pencil',
      onSelect: () => openEditModal(printer)
    },
    {
      label: 'Delete',
      icon: 'i-lucide-trash-2',
      color: 'error',
      onSelect: () => confirmDelete(printer)
    }
  ]
}

const UButtonComp = resolveComponent('UButton')
const UDropdownMenuComp = resolveComponent('UDropdownMenu')

const columns: TableColumn<PrinterView>[] = [
  { accessorKey: 'name', header: 'Name' },
  {
    accessorKey: 'model',
    header: 'Model',
    cell: ({ row }) => row.original.model ?? '—'
  },
  {
    accessorKey: 'notes',
    header: 'Notes',
    cell: ({ row }) => row.original.notes ?? '—'
  },
  {
    id: 'actions',
    header: '',
    cell: ({ row }) =>
      h(
        UDropdownMenuComp,
        {
          items: getRowActions(row.original),
          content: { align: 'end' }
        },
        () =>
          h(UButtonComp, {
            'icon': 'i-lucide-ellipsis',
            'color': 'neutral',
            'variant': 'ghost',
            'aria-label': 'Row actions'
          })
      )
  }
]
</script>

<template>
  <div>
    <UDashboardPanel>
      <template #header>
        <UDashboardNavbar title="Printers">
          <template #leading>
            <UDashboardSidebarCollapse />
          </template>
          <template #right>
            <UButton
              label="Add printer"
              icon="i-lucide-plus"
              @click="openAddModal"
            />
          </template>
        </UDashboardNavbar>
      </template>

      <template #body>
        <UTable
          :data="store.printers"
          :columns="columns"
          :loading="store.pending"
        >
          <template #empty>
            <AppPagePlaceholder
              title="No printers yet"
              description="Add your first printer to start assigning it to print jobs."
              icon="i-lucide-printer"
            />
          </template>
        </UTable>
      </template>
    </UDashboardPanel>

    <PrintersFormModal
      v-model:open="isFormModalOpen"
      :printer="editingPrinter"
    />

    <UModal
      v-model:open="isDeleteConfirmOpen"
      title="Delete printer?"
      :description="deleteTarget
        ? `\u201C${deleteTarget.name}\u201D will be permanently removed.`
        : ''"
    >
      <template #body>
        <p class="text-sm text-muted">
          Any print jobs currently assigned to this printer will be unassigned,
          not deleted.
        </p>
        <div class="mt-6 flex justify-end gap-2">
          <UButton
            label="Cancel"
            color="neutral"
            variant="ghost"
            @click="deleteTarget = null"
          />
          <UButton
            label="Delete printer"
            color="error"
            :loading="isDeleting"
            @click="handleDelete"
          />
        </div>
      </template>
    </UModal>
  </div>
</template>
