import { useMemo, useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useCartStore, useAuthStore } from '@store'
import { usersRepository, ordersRepository, coinsRepository } from '@services/repositories'
import { openRazorpayCheckout, isPaymentConfigured } from '@services/payment'
import { QUERY_KEYS, V_COINS_RULES } from '@config/constants'
import type { CustomerAddress, Order, PaymentMethod } from '@types'
import { useCartShopQuery } from '@features/customer/cart/containers/useCartShopQuery'
import { computeOrderSummary } from '@features/customer/cart/presenters'
import { CheckoutView } from '../views/CheckoutView'
import { buildOrderFromCart } from '../presenters'
import type { AddressFormValues } from '../schemas'

export function CheckoutContainer() {
  const queryClient = useQueryClient()

  const user = useAuthStore((state) => state.user)
  const setUser = useAuthStore((state) => state.setUser)

  const items = useCartStore((state) => state.items)
  const shopId = useCartStore((state) => state.shopId)
  const coupon = useCartStore((state) => state.coupon)
  const fulfilmentMethod = useCartStore((state) => state.fulfilmentMethod)
  const clearCart = useCartStore((state) => state.clearCart)

  const shopQuery = useCartShopQuery(shopId)
  const shop = shopQuery.data ?? null

  const customerAddresses = user?.role === 'customer' ? user.addresses : []
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(
    customerAddresses.find((a) => a.isDefault)?.id ?? customerAddresses[0]?.id ?? null
  )
  const [isAddressDialogOpen, setIsAddressDialogOpen] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | null>(null)
  const [placeOrderError, setPlaceOrderError] = useState<string | null>(null)
  const [isPlacingOrder, setIsPlacingOrder] = useState(false)
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null)
  const [coinsToRedeem, setCoinsToRedeem] = useState(0)

  const summary = useMemo(
    () => computeOrderSummary(items, shop, coupon, fulfilmentMethod),
    [items, shop, coupon, fulfilmentMethod]
  )

  const vCoinsBalance = user?.role === 'customer' ? user.vCoinsBalance : 0
  const maxRedeemableCoins = Math.max(
    0,
    Math.min(vCoinsBalance, Math.floor(summary.totalInPaise / V_COINS_RULES.coinValueInPaise))
  )
  const coinsDiscountInPaise = coinsToRedeem * V_COINS_RULES.coinValueInPaise
  const payableTotalInPaise = Math.max(0, summary.totalInPaise - coinsDiscountInPaise)

  const saveAddressMutation = useMutation({
    mutationFn: async (values: AddressFormValues) => {
      if (!user || user.role !== 'customer') throw new Error('Not signed in')
      const newAddress: CustomerAddress = {
        id: crypto.randomUUID(),
        label: values.label,
        line1: values.line1,
        line2: values.line2,
        city: values.city,
        state: values.state,
        pincode: values.pincode,
        latitude: 0,
        longitude: 0,
        isDefault: user.addresses.length === 0,
      }
      const nextAddresses = [...user.addresses, newAddress]
      await usersRepository.updateAddresses(user.uid, nextAddresses)
      return { nextAddresses, newAddress }
    },
    onSuccess: ({ nextAddresses, newAddress }) => {
      if (user && user.role === 'customer') setUser({ ...user, addresses: nextAddresses })
      setSelectedAddressId(newAddress.id)
      setIsAddressDialogOpen(false)
    },
  })

  const selectedAddress = customerAddresses.find((a) => a.id === selectedAddressId) ?? null

  const canPlaceOrder =
    Boolean(shop) &&
    Boolean(fulfilmentMethod) &&
    Boolean(paymentMethod) &&
    summary.meetsMinimumOrder &&
    (fulfilmentMethod !== 'delivery' || Boolean(selectedAddress)) &&
    !isPlacingOrder

  async function handlePlaceOrder() {
    if (!shop || !fulfilmentMethod || !paymentMethod || !user) return
    setPlaceOrderError(null)
    setIsPlacingOrder(true)

    try {
      let paymentStatus: 'paid' | 'pending' = 'pending'

      if (paymentMethod !== 'cod') {
        if (!isPaymentConfigured) {
          throw new Error('Online payments aren\u2019t set up yet. Please choose Cash on Delivery.')
        }
        await openRazorpayCheckout({
          amountInPaise: payableTotalInPaise,
          name: shop.name,
          description: `Order from ${shop.name}`,
          method: paymentMethod as 'upi' | 'card' | 'netbanking',
          prefill: { name: user.displayName, email: user.email, contact: user.phone ?? undefined },
        })
        paymentStatus = 'paid'
      }

      const order = buildOrderFromCart({
        customerId: user.uid,
        shop,
        items,
        coupon,
        fulfilmentMethod,
        deliveryAddress: fulfilmentMethod === 'delivery' ? selectedAddress : null,
        paymentMethod,
        paymentStatus,
        coinsRedeemed: coinsToRedeem,
        coinsDiscountInPaise,
      })

      await ordersRepository.create(order)
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.ordersCustomer(user.uid) })

      // V Coins settle after the order is safely written — redeeming
      // first and having order creation fail would strand spent coins
      // with nothing to show for them.
      const coinTasks: Promise<unknown>[] = []
      if (coinsToRedeem > 0) coinTasks.push(coinsRepository.redeem(user.uid, coinsToRedeem, { relatedOrderId: order.id }))
      const earnedCoins = V_COINS_RULES.purchaseCoinsPerPaise(order.totalInPaise)
      if (earnedCoins > 0) {
        coinTasks.push(coinsRepository.earn(user.uid, earnedCoins, 'purchase', { relatedOrderId: order.id }))
      }
      if (coinTasks.length > 0) {
        Promise.all(coinTasks).catch(() => {
          // Best-effort — the order itself already succeeded either way.
        })
      }

      clearCart()
      setConfirmedOrder(order)
    } catch (error) {
      setPlaceOrderError(error instanceof Error ? error.message : 'Could not place your order. Please try again.')
    } finally {
      setIsPlacingOrder(false)
    }
  }

  return (
    <CheckoutView
      isEmpty={items.length === 0 && !confirmedOrder}
      shopLoading={shopQuery.isLoading}
      fulfilmentMethod={fulfilmentMethod}
      addresses={customerAddresses}
      selectedAddressId={selectedAddressId}
      onSelectAddress={setSelectedAddressId}
      isAddressDialogOpen={isAddressDialogOpen}
      onAddressDialogOpenChange={setIsAddressDialogOpen}
      onSubmitAddress={(values) => saveAddressMutation.mutate(values)}
      isSavingAddress={saveAddressMutation.isPending}
      paymentMethod={paymentMethod}
      onPaymentMethodChange={setPaymentMethod}
      codEnabled={shop?.codEnabled ?? false}
      summary={summary}
      vCoinsBalance={vCoinsBalance}
      maxRedeemableCoins={maxRedeemableCoins}
      coinsToRedeem={coinsToRedeem}
      onCoinsToRedeemChange={setCoinsToRedeem}
      coinsDiscountInPaise={coinsDiscountInPaise}
      payableTotalInPaise={payableTotalInPaise}
      onPlaceOrder={handlePlaceOrder}
      isPlacingOrder={isPlacingOrder}
      placeOrderError={placeOrderError}
      canPlaceOrder={canPlaceOrder}
      confirmedOrder={confirmedOrder}
    />
  )
}
