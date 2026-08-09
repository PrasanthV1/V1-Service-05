import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from 'react-router-dom'
import { MailCheck } from 'lucide-react'
import { Input, Button } from '@components/ui'
import { FormField, FirebaseSetupNotice } from '../components'
import { forgotPasswordSchema, type ForgotPasswordFormValues } from '../schemas'
import { ROUTES } from '@config/routes'
import heroImage from '../../../assets/hero.png'

interface ForgotPasswordViewProps {
  onSubmit: (values: ForgotPasswordFormValues) => void
  isSubmitting: boolean
  errorMessage: string | null
  submittedEmail: string | null
}

export function ForgotPasswordView({
  onSubmit,
  isSubmitting,
  errorMessage,
  submittedEmail,
}: ForgotPasswordViewProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  })

  if (submittedEmail) {
    return (
      <div className="flex flex-col items-center gap-3 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
          <MailCheck className="h-7 w-7" />
        </span>
        <h1 className="font-display text-lg font-bold text-foreground">Check your email</h1>
        <p className="text-sm text-muted-foreground">
          If an account exists for <span className="font-numeric font-medium text-foreground">{submittedEmail}</span>,
          we&apos;ve sent a link to reset your password.
        </p>
        <Link to={ROUTES.login} className="mt-3">
          <Button variant="outline">Back to sign in</Button>
        </Link>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-5 flex items-center justify-center rounded-2xl bg-primary/8 px-3 py-3">
        <Link to={ROUTES.root} className="flex items-center gap-2">
          <img src={heroImage} alt="V1 Service" className="h-10 w-auto object-contain" />
        </Link>
      </div>
      <h1 className="mb-1 font-display text-xl font-bold text-foreground">Reset your password</h1>
      <p className="mb-4 text-sm text-muted-foreground">
        Enter your account email and we&apos;ll send you a reset link.
      </p>

      <FirebaseSetupNotice className="mb-4" />

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
        <FormField label="Email" htmlFor="email" error={errors.email?.message}>
          <Input id="email" type="email" autoComplete="email" placeholder="you@example.com" {...register('email')} />
        </FormField>

        {errorMessage && (
          <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {errorMessage}
          </p>
        )}

        <Button type="submit" size="lg" isLoading={isSubmitting} className="mt-1">
          Send Reset Link
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Remembered it?{' '}
        <Link to={ROUTES.login} className="font-semibold text-primary hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  )
}
