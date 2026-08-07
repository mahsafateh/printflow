export default defineEventHandler(async (event) => {
  const userId = await getCurrentUserId(event)
  return prisma.printer.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' }
  })
})
