import type { Printer } from '../generated/prisma/client'

// What `$fetch` actually hands back after the JSON round-trip:
// Prisma's `Date` fields come across the wire as ISO strings.
export type PrinterView = Omit<Printer, 'createdAt' | 'updatedAt'> & {
  createdAt: string
  updatedAt: string
}

export const usePrintersStore = defineStore('printers', () => {
  const printers = ref<PrinterView[]>([])
  const pending = ref(false)

  async function fetchPrinters() {
    pending.value = true
    try {
      printers.value = await $fetch('/api/printers')
    } finally {
      pending.value = false
    }
  }

  async function createPrinter(input: PrinterInput) {
    const created = await $fetch('/api/printers', {
      method: 'POST',
      body: input
    })
    printers.value.unshift(created)
    return created
  }

  async function updatePrinter(id: string, input: PrinterInput) {
    const updated = await $fetch(`/api/printers/${id}`, {
      method: 'PATCH',
      body: input
    })
    const idx = printers.value.findIndex(p => p.id === id)
    if (idx !== -1) printers.value[idx] = updated
    return updated
  }

  async function deletePrinter(id: string) {
    await $fetch(`/api/printers/${id}`, { method: 'DELETE' })
    printers.value = printers.value.filter(p => p.id !== id)
  }

  return {
    printers,
    pending,
    fetchPrinters,
    createPrinter,
    updatePrinter,
    deletePrinter
  }
})
