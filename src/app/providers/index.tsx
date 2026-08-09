import type { PropsWithChildren } from 'react'
import { QueryProvider } from './QueryProvider'
import { ThemeProvider } from './ThemeProvider'
import { AuthProvider } from './AuthProvider'

export { QueryProvider, ThemeProvider, AuthProvider }

/**
 * Composes every app-level provider in the correct order. Kept as one
 * component so `App.tsx` stays a clean, readable shell.
 */
export function AppProviders({ children }: PropsWithChildren) {
  return (
    <QueryProvider>
      <ThemeProvider>
        <AuthProvider>{children}</AuthProvider>
      </ThemeProvider>
    </QueryProvider>
  )
}
