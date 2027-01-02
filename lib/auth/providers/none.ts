import { type NextRequest, NextResponse } from 'next/server'

import type { AppUser, AuthProvider } from '@/lib/auth/types'

export const DEFAULT_ANONYMOUS_USER_ID = 'anonymous-user'
const GUEST_COOKIE_NAME = 'vectron_guest_id'

export const noneAuthProvider: AuthProvider = {
  name: 'none',
  capabilities: {
    signUp: false,
    passwordReset: false,
    deleteUser: false,
    oauth: false,
    emailVerification: false,
    share: false
  },

  async getCurrentUser(): Promise<AppUser | null> {
    return null
  },

  async getCurrentUserId(): Promise<string | undefined> {
    if (process.env.MORPHIC_CLOUD_DEPLOYMENT === 'true') {
      throw new Error(
        'ENABLE_AUTH=false is not allowed in MORPHIC_CLOUD_DEPLOYMENT'
      )
    }

    if (typeof window === 'undefined') {
      try {
        const { cookies } = await import('next/headers')
        const cookieStore = await cookies()
        const guestId = cookieStore.get(GUEST_COOKIE_NAME)?.value
        if (guestId) {
          return guestId
        }
      } catch {
        // Fallback if called outside request context
      }
    }

    return process.env.ANONYMOUS_USER_ID || DEFAULT_ANONYMOUS_USER_ID
  },

  async handleSession(request: NextRequest): Promise<NextResponse> {
    const existingGuestId = request.cookies.get(GUEST_COOKIE_NAME)?.value
    if (existingGuestId) {
      return NextResponse.next({ request })
    }

    const newGuestId = guest_${crypto.randomUUID()}
    request.cookies.set(GUEST_COOKIE_NAME, newGuestId)

    const response = NextResponse.next({ request })
    response.cookies.set(GUEST_COOKIE_NAME, newGuestId, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24 * 365
    })

    return response
  }
}