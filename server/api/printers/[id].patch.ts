export default defineEventHandler(async (event) => {
  const userId = await getCurrentUserId(event)
  const id = getRouterParam(event, 'id')
  if (!id) {
    throw createError({ statusCode: 400, statusMessage: 'Missing printer id' })
  }

  const existing = await prisma.printer.findFirst({ where: { id, userId } })
  if (!existing) {
    throw createError({ statusCode: 404, statusMessage: 'Printer not found' })
  }

  const input = await readValidatedBody(event, printerSchema.parse)

  return prisma.printer.update({
    where: { id },
    data: {
      name: input.name,
      model: input.model?.trim() || null,
      notes: input.notes?.trim() || null
    }
  })
})
