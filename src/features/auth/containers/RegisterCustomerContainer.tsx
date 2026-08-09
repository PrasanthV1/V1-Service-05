import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { authService } from '@services/firebase'
import { usersRepository, coinsRepository } from '@services/repositories'
import { useAuthStore } from '@store'
import { ROUTES } from '@config/routes'
import { V_COINS_RULES } from '@config/constants'
import { RegisterCustomerView } from '../views/RegisterCustomerView'
import type { RegisterCustomerFormValues } from '../schemas'
import { mapAuthErrorToMessage } from '../presenters/auth-error.presenter'

export function RegisterCustomerContainer() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const setUser = useAuthStore((state) => state.setUser)

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  async function handleSubmit(values: RegisterCustomerFormValues) {
    setErrorMessage(null)
    setIsSubmitting(true)
    try {
      const firebaseUser = await authService.signUp(values.email, values.password, values.displayName)
      const profile = await usersRepository.createCustomerProfile(firebaseUser.uid, {
        email: values.email,
        password: values.password,
        displayName: values.displayName,
        phone: values.phone,
        role: 'customer',
      })
      setUser(profile)

      // Referral bonus — non-blocking. A referral link failing to pay
      // out shouldn't stop someone from finishing registration.
      const referrerId = searchParams.get('ref')
      if (referrerId && referrerId !== firebaseUser.uid) {
        Promise.all([
          coinsRepository.earn(firebaseUser.uid, V_COINS_RULES.referralRewardReferee, 'referral'),
          coinsRepository.earn(referrerId, V_COINS_RULES.referralRewardReferrer, 'referral'),
        ]).catch(() => {
          // Best-effort — the referrer's coins just won't post if this fails.
        })
      }

      navigate(ROUTES.customer.home, { replace: true })
    } catch (error) {
      setErrorMessage(mapAuthErrorToMessage(error))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <RegisterCustomerView onSubmit={handleSubmit} isSubmitting={isSubmitting} errorMessage={errorMessage} />
  )
}
