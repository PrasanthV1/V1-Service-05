import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { authService } from '@services/firebase'
import { usersRepository } from '@services/repositories'
import { useAuthStore } from '@store'
import { ROUTES } from '@config/routes'
import type { UserRole } from '@types'
import { LoginView } from '../views/LoginView'
import type { LoginFormValues } from '../schemas'
import { mapAuthErrorToMessage } from '../presenters/auth-error.presenter'

interface LoginContainerProps {
  role: UserRole
}

export function LoginContainer({ role }: LoginContainerProps) {
  const navigate = useNavigate()
  const location = useLocation()
  const setUser = useAuthStore((state) => state.setUser)

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  async function handleSubmit(values: LoginFormValues) {
    setErrorMessage(null)
    setIsSubmitting(true)
    try {
      await authService.setRememberMe(values.rememberMe)
      const firebaseUser = await authService.signIn(values.email, values.password)
      const profile = await usersRepository.getProfile(firebaseUser.uid)

      if (!profile) {
        await authService.signOut()
        setErrorMessage('We could not find your profile. Please contact support.')
        return
      }

      if (profile.role !== role) {
        await authService.signOut()
        setErrorMessage(
          role === 'seller'
            ? 'This email is registered as a customer. Use the Customer tab to sign in.'
            : 'This email is registered as a shop owner. Use the Shop Owner tab to sign in.'
        )
        return
      }

      setUser(profile)
      const redirectState = location.state as { from?: { pathname?: string } } | null
      const redirectTo =
        redirectState?.from?.pathname ??
        (role === 'seller' ? ROUTES.seller.dashboard : ROUTES.customer.home)
      navigate(redirectTo, { replace: true })
    } catch (error) {
      setErrorMessage(mapAuthErrorToMessage(error))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <LoginView
      role={role}
      onSubmit={handleSubmit}
      isSubmitting={isSubmitting}
      errorMessage={errorMessage}
    />
  )
}
