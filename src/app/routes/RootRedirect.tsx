import { Navigate } from 'react-router-dom'
import { useAuthStore } from '@store'
import { ROUTES } from '@config/routes'

export function RootRedirect() {
  const user = useAuthStore((state) => state.user)
  const isInitializing = useAuthStore((state) => state.isInitializing)

  if (isInitializing) return null

  if (!user) return <Navigate to={ROUTES.login} replace />
  return (
    <Navigate to={user.role === 'seller' ? ROUTES.seller.dashboard : ROUTES.customer.home} replace />
  )
}
