import { env } from '@config/env'

export const isPaymentConfigured = Boolean(env.razorpayKeyId)

interface RazorpaySuccessResponse {
  razorpay_payment_id: string
  razorpay_order_id?: string
  razorpay_signature?: string
}

interface OpenCheckoutOptions {
  amountInPaise: number
  name: string
  description: string
  method?: 'upi' | 'card' | 'netbanking'
  prefill?: { name?: string; email?: string; contact?: string }
}

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void
      on: (event: string, handler: (response: unknown) => void) => void
    }
  }
}

let scriptPromise: Promise<void> | null = null

function loadRazorpayScript(): Promise<void> {
  if (window.Razorpay) return Promise.resolve()
  if (scriptPromise) return scriptPromise

  scriptPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.onload = () => resolve()
    script.onerror = () => reject(new Error('Failed to load payment gateway'))
    document.body.appendChild(script)
  })
  return scriptPromise
}

/**
 * Opens Razorpay's hosted checkout widget for the given amount.
 *
 * ⚠️ Production note: this demo passes `amount` directly for
 * simplicity. Razorpay strongly recommends creating the `order_id`
 * server-side (via your backend + Razorpay secret key) and verifying
 * the payment signature server-side after success — doing amount-only
 * client-side checkout is fine for development but is not tamper-proof
 * for a real launch. Wire up `src/services/api/http-client.ts` to a
 * backend endpoint that creates the order and verifies the webhook/
 * signature once one exists.
 */
export function openRazorpayCheckout(options: OpenCheckoutOptions): Promise<RazorpaySuccessResponse> {
  return new Promise((resolve, reject) => {
    if (!isPaymentConfigured) {
      reject(new Error('Payment gateway is not configured yet. Contact support.'))
      return
    }

    loadRazorpayScript()
      .then(() => {
        if (!window.Razorpay) {
          reject(new Error('Payment gateway failed to load'))
          return
        }

        const razorpay = new window.Razorpay({
          key: env.razorpayKeyId,
          amount: options.amountInPaise,
          currency: 'INR',
          name: 'V1 Service',
          description: options.description,
          method: options.method ? { [options.method]: true } : undefined,
          prefill: options.prefill,
          theme: { color: '#0f6e4e' },
          handler: (response: unknown) => resolve(response as RazorpaySuccessResponse),
          modal: {
            ondismiss: () => reject(new Error('Payment was cancelled')),
          },
        })

        razorpay.on('payment.failed', () => reject(new Error('Payment failed. Please try again.')))
        razorpay.open()
      })
      .catch(reject)
  })
}
