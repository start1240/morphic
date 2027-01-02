import { cookies } from 'next/headers'

import { getAuthProvider } from '@/lib/auth/provider'
import { GUEST_COOKIE_NAME } from '@/lib/auth/providers/none'
import { perfLog } from '@/lib/utils/perf-logging'
import { incrementAuthCallCount } from '@/lib/utils/perf-tracking'

import type { AppUser } from './types'

export async function getCurrentUser(): Promise<AppUser | null> {
  return getAuthProvider().getCurrentUser()
}

export async function getCurrentUserId() {
  const count = incrementAuthCallCount()
  perfLog(getCurrentUserId called - count: ${count})

  const provider = getAuthProvider()
  if (provider.name === 'none') {
    try {
      const cookieStore = await cookies()
      const guestId = cookieStore.get(GUEST_COOKIE_NAME)?.value
      if (guestId) {
        return guestId
      }
    } catch {
      // Fallback outside request context
    }
  }

  if (provider.getCurrentUserId) {
    return provider.getCurrentUserId()
  }

  const user = await provider.getCurrentUser()
  return user?.id
}