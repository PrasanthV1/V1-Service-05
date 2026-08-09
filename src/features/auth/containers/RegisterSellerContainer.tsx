import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { authService } from '@services/firebase'
import { usersRepository } from '@services/repositories'
import { useAuthStore } from '@store'
import { ROUTES } from '@config/routes'
import { RegisterSellerView } from '../views/RegisterSellerView'
import type { RegisterSellerFormValues } from '../schemas'
import { mapAuthErrorToMessage } from '../presenters/auth-error.presenter'

export function RegisterSellerContainer() {
  const navigate = useNavigate()
  const setUser = useAuthStore((state) => state.setUser)

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  async function handleSubmit(values: RegisterSellerFormValues) {
    setErrorMessage(null)
    setIsSubmitting(true)
    try {
      const firebaseUser = await authService.signUp(values.email, values.password, values.displayName)
      const profile = await usersRepository.createSellerProfile(firebaseUser.uid, {
        email: values.email,
        password: values.password,
        displayName: values.displayName,
        phone: values.phone,
        role: 'seller',
        shopName: values.shopName,
      })
      setUser(profile)
      navigate(ROUTES.seller.dashboard, { replace: true })
    } catch (error) {
      setErrorMessage(mapAuthErrorToMessage(error))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <RegisterSellerView onSubmit={handleSubmit} isSubmitting={isSubmitting} errorMessage={errorMessage} />
  )
}
