import type { H3Event } from 'h3'

// The demo user id used by prisma/seed.ts. Kept exported so demo/login
// flows can look this user up by a stable, memorable id.
export const DEMO_USER_ID = 'demo-user'

/**
 * Returns the current user's id from the session, or throws 401.
 * Every API route that touches user-scoped data (printers, filaments,
 * projects, jobs) should call this before querying Prisma so authorization
 * lives in one place.
 */
export async function getCurrentUserId(event: H3Event): Promise<string> {
  const { user } = await requireUserSession(event)
  return user.id
}
