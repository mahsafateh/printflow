export default defineEventHandler(async (event) => {
  const userId = await getCurrentUserId(event)
  const input = await readValidatedBody(event, printerSchema.parse)
  return prisma.printer.create({
    data: {
      name: input.name,
      model: input.model?.trim() || null,
      notes: input.notes?.trim() || null,
      userId
    }
  })
})
