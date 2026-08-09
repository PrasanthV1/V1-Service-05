import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from 'react-router-dom'
import { Input, Button } from '@components/ui'
import { FormField, PasswordInput, RoleTabs, FirebaseSetupNotice } from '../components'
import { loginSchema, type LoginFormValues } from '../schemas'
import { ROUTES } from '@config/routes'
import type { UserRole } from '@types'
import heroImage from '../../../assets/hero.png'

interface LoginViewProps {
  role: UserRole
  onSubmit: (values: LoginFormValues) => void
  isSubmitting: boolean
  errorMessage: string | null
}

export function LoginView({ role, onSubmit, isSubmitting, errorMessage }: LoginViewProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '', rememberMe: true },
  })

  const registerLink = role === 'seller' ? ROUTES.registerSeller : ROUTES.registerCustomer

  return (
    <div>
      <div className="mb-5 flex items-center justify-center rounded-2xl bg-primary/8 px-3 py-3">
        <Link to={ROUTES.root} className="flex items-center gap-2">
          <img src={heroImage} alt="V1 Service" className="h-10 w-auto object-contain" />
        </Link>
      </div>

      <RoleTabs customerTo={ROUTES.login} sellerTo={ROUTES.sellerLogin} />

      <h1 className="mb-1 font-display text-xl font-bold text-foreground">
        {role === 'seller' ? 'Seller sign in' : 'Welcome back'}
      </h1>
      <p className="mb-4 text-sm text-muted-foreground">
        {role === 'seller'
          ? 'Sign in to manage your shop, orders and products.'
          : 'Sign in to continue ordering from shops near you.'}
      </p>

      <FirebaseSetupNotice className="mb-4" />

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
        <FormField label="Email" htmlFor="email" error={errors.email?.message}>
          <Input id="email" type="email" autoComplete="email" placeholder="you@example.com" {...register('email')} />
        </FormField>

        <FormField label="Password" htmlFor="password" error={errors.password?.message}>
          <PasswordInput id="password" autoComplete="current-password" placeholder="••••••••" {...register('password')} />
        </FormField>

        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-sm text-muted-foreground">
            <input type="checkbox" className="h-4 w-4 rounded border-input accent-primary" {...register('rememberMe')} />
            Remember me
          </label>
          <Link to={ROUTES.forgotPassword} className="text-sm font-medium text-primary hover:underline">
            Forgot password?
          </Link>
        </div>

        {errorMessage && (
          <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {errorMessage}
          </p>
        )}

        <Button type="submit" size="lg" isLoading={isSubmitting} className="mt-1">
          Sign In
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Don&apos;t have an account?{' '}
        <Link to={registerLink} className="font-semibold text-primary hover:underline">
          Register
        </Link>
      </p>
    </div>
  )
}
