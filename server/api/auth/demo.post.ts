export default defineEventHandler(async (event) => {
  const dbUser = await prisma.user.findUnique({
    where: { id: DEMO_USER_ID }
  })

  if (!dbUser) {
    throw createError({
      statusCode: 500,
      statusMessage:
        'Demo user is not seeded. Run `pnpm tsx prisma/seed.ts` first.'
    })
  }

  await setUserSession(event, {
    user: {
      id: dbUser.id,
      email: dbUser.email,
      name: dbUser.name,
      image: dbUser.image
    },
    loggedInAt: Date.now()
  })

  return { success: true }
})
