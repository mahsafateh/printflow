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

  await prisma.printer.delete({ where: { id } })
  return { success: true }
})
