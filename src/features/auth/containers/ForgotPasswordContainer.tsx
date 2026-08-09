import { useState } from 'react'
import { authService } from '@services/firebase'
import { ForgotPasswordView } from '../views/ForgotPasswordView'
import type { ForgotPasswordFormValues } from '../schemas'
import { mapAuthErrorToMessage } from '../presenters/auth-error.presenter'

export function ForgotPasswordContainer() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null)

  async function handleSubmit(values: ForgotPasswordFormValues) {
    setErrorMessage(null)
    setIsSubmitting(true)
    try {
      await authService.sendPasswordReset(values.email)
      setSubmittedEmail(values.email)
    } catch (error) {
      // Deliberately still shows the generic "check your email" success
      // state for user-not-found, so this endpoint can't be used to
      // enumerate registered emails — except for genuine errors like
      // rate limiting or network failure, which the user does need to see.
      const message = mapAuthErrorToMessage(error)
      if (message.toLowerCase().includes('no account')) {
        setSubmittedEmail(values.email)
      } else {
        setErrorMessage(message)
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <ForgotPasswordView
      onSubmit={handleSubmit}
      isSubmitting={isSubmitting}
      errorMessage={errorMessage}
      submittedEmail={submittedEmail}
    />
  )
}
