import type { PropsWithChildren } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '@store'
import { ROUTES } from '@config/routes'
import type { UserRole } from '@types'

/**
 * Full-screen splash shown only during the very first auth check
 * (before Firebase has told us whether anyone is signed in).
 */
function AuthSplash() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-muted border-t-primary" />
    </div>
  )
}

/** Blocks unauthenticated users from a subtree, sending them to login. */
export function RequireAuth({ children }: PropsWithChildren) {
  const user = useAuthStore((state) => state.user)
  const isInitializing = useAuthStore((state) => state.isInitializing)
  const location = useLocation()

  if (isInitializing) return <AuthSplash />

  if (!user) {
    const loginPath = location.pathname.startsWith('/seller')
      ? ROUTES.sellerLogin
      : ROUTES.login
    return <Navigate to={loginPath} state={{ from: location }} replace />
  }

  return children
}

/** Blocks a subtree unless the signed-in user has the given role. */
export function RequireRole({
  role,
  children,
}: PropsWithChildren<{ role: UserRole }>) {
  const user = useAuthStore((state) => state.user)
  const isInitializing = useAuthStore((state) => state.isInitializing)

  if (isInitializing) return <AuthSplash />
  if (!user) return <Navigate to={ROUTES.login} replace />
  if (user.role !== role) {
    const fallback = user.role === 'seller' ? ROUTES.seller.dashboard : ROUTES.customer.home
    return <Navigate to={fallback} replace />
  }

  return children
}

/** Sends an already-authenticated user away from auth screens (login/register). */
export function RedirectIfAuthed({ children }: PropsWithChildren) {
  const user = useAuthStore((state) => state.user)
  const isInitializing = useAuthStore((state) => state.isInitializing)

  if (isInitializing) return <AuthSplash />
  if (user) {
    const destination = user.role === 'seller' ? ROUTES.seller.dashboard : ROUTES.customer.home
    return <Navigate to={destination} replace />
  }

  return children
}
