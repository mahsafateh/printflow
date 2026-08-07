// Augments `nuxt-auth-utils` with the shape of our session's user object.
// The module reads this to type `useUserSession()` and `requireUserSession()`.
declare module '#auth-utils' {
  interface User {
    id: string
    email: string
    name: string | null
    image: string | null
  }

  interface UserSession {
    user: User
    loggedInAt: number
  }
}

export {}
