export default defineOAuthGoogleEventHandler({
  config: {
    scope: ['email', 'profile']
  },
  async onSuccess(event, { user }) {
    // Google's userinfo endpoint returns { sub, email, name, picture, ... }.
    // We use email as the natural key since it's guaranteed unique per Google
    // account; if the same person signs in again, we update their name/image
    // in case they changed it in their Google profile.
    const dbUser = await prisma.user.upsert({
      where: { email: user.email },
      update: {
        name: user.name ?? null,
        image: user.picture ?? null
      },
      create: {
        email: user.email,
        name: user.name ?? null,
        image: user.picture ?? null
      }
    })

    await setUserSession(event, {
      user: {
        id: dbUser.id,
        email: dbUser.email,
        name: dbUser.name,
        image: dbUser.image
      },
      loggedInAt: Date.now()
    })

    return sendRedirect(event, '/')
  },
  onError(event, error) {
    console.error('Google OAuth error:', error)
    return sendRedirect(event, '/login?error=oauth')
  }
})
