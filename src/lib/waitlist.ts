import { unstable_cache, revalidatePath } from 'next/cache'
import { prisma } from './prisma'

export type JoinWaitlistInput = {
  email: string
  referrer?: string
}

export const getWaitlistCounts = unstable_cache(
  async () => {
    const total = await prisma.waitlistEntry.count()
    return { total }
  },
  ['waitlist-counts'],
  {
    revalidate: 60,
    tags: ['waitlist-counts'],
  }
)

export async function joinWaitlist(input: JoinWaitlistInput) {
  const normalizedEmail = input.email.trim().toLowerCase()
  const normalizedReferrer = input.referrer?.trim() || null

  const existing = await prisma.waitlistEntry.findUnique({
    where: { email: normalizedEmail },
    select: {
      id: true,
      email: true,
      position: true,
      createdAt: true,
    },
  })

  if (existing) {
    const counts = await getWaitlistCounts()
    return {
      created: false as const,
      entry: existing,
      counts,
    }
  }

  const entry = await prisma.$transaction(async (tx) => {
    const total = await tx.waitlistEntry.count()
    return tx.waitlistEntry.create({
      data: {
        email: normalizedEmail,
        referrer: normalizedReferrer,
        position: total + 1,
      },
      select: {
        id: true,
        email: true,
        position: true,
        createdAt: true,
      },
    })
  })

  revalidatePath('/')

  const counts = await getWaitlistCounts()
  return {
    created: true as const,
    entry,
    counts,
  }
}
