import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from 'react-router-dom'
import { Input, Button } from '@components/ui'
import { FormField, PasswordInput, RoleTabs, FirebaseSetupNotice } from '../components'
import { registerSellerSchema, type RegisterSellerFormValues } from '../schemas'
import { ROUTES } from '@config/routes'
import heroImage from '../../../assets/hero.png'

interface RegisterSellerViewProps {
  onSubmit: (values: RegisterSellerFormValues) => void
  isSubmitting: boolean
  errorMessage: string | null
}

export function RegisterSellerView({ onSubmit, isSubmitting, errorMessage }: RegisterSellerViewProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterSellerFormValues>({
    resolver: zodResolver(registerSellerSchema),
    defaultValues: {
      displayName: '',
      shopName: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
      agreeToTerms: false as unknown as true,
    },
  })

  return (
    <div>
      <div className="mb-5 flex items-center justify-center rounded-2xl bg-primary/8 px-3 py-3">
        <Link to={ROUTES.root} className="flex items-center gap-2">
          <img src={heroImage} alt="V1 Service" className="h-10 w-auto object-contain" />
        </Link>
      </div>

      <RoleTabs customerTo={ROUTES.registerCustomer} sellerTo={ROUTES.registerSeller} />

      <h1 className="mb-1 font-display text-xl font-bold text-foreground">List your shop</h1>
      <p className="mb-4 text-sm text-muted-foreground">
        Zero commission — you keep 100% of delivery charges. Just a flat monthly subscription.
      </p>

      <FirebaseSetupNotice className="mb-4" />

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
        <FormField label="Your name" htmlFor="displayName" error={errors.displayName?.message}>
          <Input id="displayName" autoComplete="name" placeholder="Jane Doe" {...register('displayName')} />
        </FormField>

        <FormField label="Shop name" htmlFor="shopName" error={errors.shopName?.message}>
          <Input id="shopName" placeholder="Jane's Fresh Mart" {...register('shopName')} />
        </FormField>

        <FormField label="Email" htmlFor="email" error={errors.email?.message}>
          <Input id="email" type="email" autoComplete="email" placeholder="shop@example.com" {...register('email')} />
        </FormField>

        <FormField label="Mobile number" htmlFor="phone" error={errors.phone?.message}>
          <Input id="phone" type="tel" autoComplete="tel" placeholder="98765 43210" {...register('phone')} />
        </FormField>

        <FormField label="Password" htmlFor="password" error={errors.password?.message}>
          <PasswordInput id="password" autoComplete="new-password" placeholder="••••••••" {...register('password')} />
        </FormField>

        <FormField label="Confirm password" htmlFor="confirmPassword" error={errors.confirmPassword?.message}>
          <PasswordInput
            id="confirmPassword"
            autoComplete="new-password"
            placeholder="••••••••"
            {...register('confirmPassword')}
          />
        </FormField>

        <label className="flex items-start gap-2 text-sm text-muted-foreground">
          <input type="checkbox" className="mt-0.5 h-4 w-4 rounded border-input accent-primary" {...register('agreeToTerms')} />
          <span>
            I agree to the{' '}
            <Link to={ROUTES.legal.terms} className="font-medium text-primary hover:underline">
              Terms
            </Link>{' '}
            and{' '}
            <Link to={ROUTES.legal.privacy} className="font-medium text-primary hover:underline">
              Privacy Policy
            </Link>
          </span>
        </label>
        {errors.agreeToTerms && (
          <p role="alert" className="-mt-2 text-xs font-medium text-destructive">
            {errors.agreeToTerms.message}
          </p>
        )}

        {errorMessage && (
          <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {errorMessage}
          </p>
        )}

        <Button type="submit" size="lg" isLoading={isSubmitting} className="mt-1">
          Create Shop Account
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already have a shop account?{' '}
        <Link to={ROUTES.sellerLogin} className="font-semibold text-primary hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  )
}
