import { auth, currentUser } from '@clerk/nextjs/server'
import { db } from './db'
import type { Role } from '@prisma/client'

export async function getCurrentUser() {
  const { userId } = await auth()
  if (!userId) return null

  const user = await db.user.findUnique({
    where: { clerkId: userId },
    include: {
      organization: true,
      manager: true,
    },
  })

  return user
}

export async function requireUser() {
  const user = await getCurrentUser()
  if (!user) {
    throw new Error('Unauthorized')
  }
  return user
}

export async function requireRole(allowedRoles: Role[]) {
  const user = await requireUser()
  if (!allowedRoles.includes(user.role)) {
    throw new Error('Forbidden')
  }
  return user
}

export async function syncUserFromClerk() {
  const clerkUser = await currentUser()
  if (!clerkUser) return null

  const existingUser = await db.user.findUnique({
    where: { clerkId: clerkUser.id },
  })

  if (existingUser) {
    return existingUser
  }

  // Create new user
  const newUser = await db.user.create({
    data: {
      clerkId: clerkUser.id,
      email: clerkUser.emailAddresses[0]?.emailAddress ?? '',
      name: `${clerkUser.firstName ?? ''} ${clerkUser.lastName ?? ''}`.trim() || null,
      avatarUrl: clerkUser.imageUrl,
    },
  })

  return newUser
}

export function canAccessProject(userRole: Role, isProjectMember: boolean) {
  if (userRole === 'EXECUTIVE') return true
  if (userRole === 'MANAGER') return true
  return isProjectMember
}

export function canManageTeam(userRole: Role) {
  return userRole === 'MANAGER' || userRole === 'EXECUTIVE'
}

export function canViewExecutiveDashboard(userRole: Role) {
  return userRole === 'EXECUTIVE'
}
