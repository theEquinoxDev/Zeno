import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '../generated/prisma/client'

const connectionString = process.env.DATABASE_URL

if (!connectionString) {
  throw new Error('DATABASE_URL is not set')
}

const adapter = new PrismaPg({ connectionString })

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
  schemaVersion: string | undefined
}

const CURRENT_SCHEMA_VERSION = 'v2-password-hash'

if (globalForPrisma.schemaVersion !== CURRENT_SCHEMA_VERSION) {
  globalForPrisma.prisma = undefined
  globalForPrisma.schemaVersion = CURRENT_SCHEMA_VERSION
}

export const prisma = globalForPrisma.prisma ?? new PrismaClient({ adapter })

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma
}
