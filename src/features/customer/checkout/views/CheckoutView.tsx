import { Button, Skeleton } from '@components/ui'
import { EmptyState } from '@components/common'
import { ShoppingCart } from 'lucide-react'
import { ROUTES } from '@config/routes'
import { formatPaiseToRupees } from '@lib/format'
import type { CustomerAddress, FulfilmentMethod, Order, PaymentMethod } from '@types'
import { OrderSummaryCard } from '@features/customer/cart/components'
import type { OrderSummary } from '@features/customer/cart/presenters'
import {
  AddressSection,
  AddAddressDialog,
  PaymentMethodSelector,
  OrderConfirmation,
  CoinsRedeemCard,
} from '../components'
import type { AddressFormValues } from '../schemas'

interface CheckoutViewProps {
  isEmpty: boolean
  shopLoading: boolean
  fulfilmentMethod: FulfilmentMethod | null

  addresses: CustomerAddress[]
  selectedAddressId: string | null
  onSelectAddress: (id: string) => void
  isAddressDialogOpen: boolean
  onAddressDialogOpenChange: (open: boolean) => void
  onSubmitAddress: (values: AddressFormValues) => void
  isSavingAddress: boolean

  paymentMethod: PaymentMethod | null
  onPaymentMethodChange: (method: PaymentMethod) => void
  codEnabled: boolean

  summary: OrderSummary
  vCoinsBalance: number
  maxRedeemableCoins: number
  coinsToRedeem: number
  onCoinsToRedeemChange: (coins: number) => void
  coinsDiscountInPaise: number
  payableTotalInPaise: number

  onPlaceOrder: () => void
  isPlacingOrder: boolean
  placeOrderError: string | null
  canPlaceOrder: boolean

  confirmedOrder: Order | null
}

export function CheckoutView({
  isEmpty,
  shopLoading,
  fulfilmentMethod,
  addresses,
  selectedAddressId,
  onSelectAddress,
  isAddressDialogOpen,
  onAddressDialogOpenChange,
  onSubmitAddress,
  isSavingAddress,
  paymentMethod,
  onPaymentMethodChange,
  codEnabled,
  summary,
  vCoinsBalance,
  maxRedeemableCoins,
  coinsToRedeem,
  onCoinsToRedeemChange,
  coinsDiscountInPaise,
  payableTotalInPaise,
  onPlaceOrder,
  isPlacingOrder,
  placeOrderError,
  canPlaceOrder,
  confirmedOrder,
}: CheckoutViewProps) {
  if (confirmedOrder) {
    return <OrderConfirmation order={confirmedOrder} />
  }

  if (isEmpty) {
    return (
      <EmptyState
        icon={<ShoppingCart className="h-8 w-8" />}
        title="Your cart is empty"
        description="Add items to your cart before checking out."
        actionLabel="Browse shops"
        onAction={() => (window.location.href = ROUTES.customer.home)}
      />
    )
  }

  if (shopLoading) {
    return (
      <div className="flex flex-col gap-4">
        <Skeleton className="h-40 w-full rounded-2xl" />
        <Skeleton className="h-40 w-full rounded-2xl" />
        <Skeleton className="h-40 w-full rounded-2xl" />
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-5 pb-28 sm:pb-6">
      {fulfilmentMethod === 'delivery' && (
        <>
          <AddressSection
            addresses={addresses}
            selectedAddressId={selectedAddressId}
            onSelect={onSelectAddress}
            onAddNew={() => onAddressDialogOpenChange(true)}
          />
          <AddAddressDialog
            open={isAddressDialogOpen}
            onOpenChange={onAddressDialogOpenChange}
            onSubmit={onSubmitAddress}
            isSubmitting={isSavingAddress}
          />
        </>
      )}

      <PaymentMethodSelector value={paymentMethod} onChange={onPaymentMethodChange} codEnabled={codEnabled} />

      <CoinsRedeemCard
        vCoinsBalance={vCoinsBalance}
        maxRedeemableCoins={maxRedeemableCoins}
        coinsToRedeem={coinsToRedeem}
        onChange={onCoinsToRedeemChange}
        coinsDiscountInPaise={coinsDiscountInPaise}
      />

      <OrderSummaryCard summary={summary} />

      {coinsDiscountInPaise > 0 && (
        <div className="flex items-center justify-between rounded-2xl bg-warning/10 px-4 py-3 text-sm">
          <span className="text-muted-foreground">V Coins applied</span>
          <span className="font-numeric font-semibold text-foreground">
            − {formatPaiseToRupees(coinsDiscountInPaise)}
          </span>
        </div>
      )}

      {placeOrderError && (
        <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {placeOrderError}
        </p>
      )}

      <div className="glass-panel fixed inset-x-3 bottom-3 z-40 flex items-center justify-between gap-3 rounded-2xl p-3 sm:sticky sm:bottom-4">
        <div>
          <p className="text-xs text-muted-foreground">Total</p>
          <p className="font-numeric text-lg font-bold text-foreground">{formatPaiseToRupees(payableTotalInPaise)}</p>
        </div>
        <Button size="lg" onClick={onPlaceOrder} isLoading={isPlacingOrder} disabled={!canPlaceOrder}>
          Place Order
        </Button>
      </div>
    </div>
  )
}
