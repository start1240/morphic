import { type NextRequest, NextResponse } from 'next/server'

import type { AppUser, AuthProvider } from '@/lib/auth/types'

export const DEFAULT_ANONYMOUS_USER_ID = 'anonymous-user'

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

    if (process.env.NODE_ENV !== 'test') {
      console.warn(
        'Authentication disabled. Running in anonymous mode.\n' +
          'All users share the same user ID. For personal use only.'
      )
    }

    return process.env.ANONYMOUS_USER_ID || DEFAULT_ANONYMOUS_USER_ID
  },

  async handleSession(request: NextRequest): Promise<NextResponse> {
    return NextResponse.next({ request })
  }
}