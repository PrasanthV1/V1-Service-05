import { create } from 'zustand'
import type { AuthUser } from '@types'

interface AuthState {
  user: AuthUser | null
  isInitializing: boolean // true until Firebase's first onAuthStateChanged fires
  setUser: (user: AuthUser | null) => void
  setInitializing: (value: boolean) => void
  clear: () => void
}

/**
 * Holds only the *session* — the currently signed-in user (customer
 * or seller) and whether Firebase auth has finished its first check.
 * This is intentionally separate from React Query's server-state
 * caches (profile documents, orders, etc.), per the store/query split
 * described in README.md.
 */
export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isInitializing: true,
  setUser: (user) => set({ user }),
  setInitializing: (value) => set({ isInitializing: value }),
  clear: () => set({ user: null }),
}))
