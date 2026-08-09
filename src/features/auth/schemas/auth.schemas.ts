import { z } from 'zod'

const emailField = z.string().trim().min(1, 'Email is required').email('Enter a valid email')

const passwordField = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .regex(/[A-Z]/, 'Include at least one uppercase letter')
  .regex(/[0-9]/, 'Include at least one number')

const phoneField = z
  .string()
  .trim()
  .regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit mobile number')

export const loginSchema = z.object({
  email: emailField,
  password: z.string().min(1, 'Password is required'),
  rememberMe: z.boolean(),
})
export type LoginFormValues = z.infer<typeof loginSchema>

export const registerCustomerSchema = z
  .object({
    displayName: z.string().trim().min(2, 'Enter your full name'),
    email: emailField,
    phone: phoneField,
    password: passwordField,
    confirmPassword: z.string(),
    agreeToTerms: z.literal(true, {
      message: 'You must accept the Terms & Privacy Policy',
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  })
export type RegisterCustomerFormValues = z.infer<typeof registerCustomerSchema>

export const registerSellerSchema = z
  .object({
    displayName: z.string().trim().min(2, 'Enter your full name'),
    shopName: z.string().trim().min(2, 'Enter your shop name'),
    email: emailField,
    phone: phoneField,
    password: passwordField,
    confirmPassword: z.string(),
    agreeToTerms: z.literal(true, {
      message: 'You must accept the Terms & Privacy Policy',
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  })
export type RegisterSellerFormValues = z.infer<typeof registerSellerSchema>

export const forgotPasswordSchema = z.object({
  email: emailField,
})
export type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>
