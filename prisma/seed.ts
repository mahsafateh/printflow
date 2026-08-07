import 'dotenv/config'
import { prisma } from '../server/utils/prisma'
import { DEMO_USER_ID } from '../server/utils/auth'

async function main() {
  await prisma.user.upsert({
    where: { id: DEMO_USER_ID },
    update: {},
    create: {
      id: DEMO_USER_ID,
      email: 'demo@printflow.dev',
      name: 'Demo User'
    }
  })
  console.log(`Seeded demo user: ${DEMO_USER_ID}`)
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error)
    await prisma.$disconnect()
    process.exit(1)
  })
