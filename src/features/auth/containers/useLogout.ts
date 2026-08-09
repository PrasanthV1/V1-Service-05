import { useNavigate } from 'react-router-dom'
import { authService } from '@services/firebase'
import { useAuthStore, useCartStore } from '@store'
import { ROUTES } from '@config/routes'

export function useLogout() {
  const navigate = useNavigate()
  const clearAuth = useAuthStore((state) => state.clear)
  const clearCart = useCartStore((state) => state.clearCart)

  return async function logout() {
    await authService.signOut()
    clearAuth()
    clearCart()
    navigate(ROUTES.login, { replace: true })
  }
}
