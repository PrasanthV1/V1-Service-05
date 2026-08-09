import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { ordersRepository, notificationsRepository } from '@services/repositories'
import { QUERY_KEYS } from '@config/constants'
import type { Order, OrderStatus } from '@types'
import { SellerOrderDetailsView } from '../views/SellerOrderDetailsView'
import { VerifyPickupOtpDialog, CancelOrderDialog } from '../components'
import { useSellerOrderQuery, useOrderCustomerQuery } from './useSellerOrderDetailsQueries'
import {
  appendStatusEvent,
  buildCustomerNotification,
  canCancel,
  generatePickupOtp,
  getPrimaryAction,
} from '../presenters'

export function SellerOrderDetailsContainer() {
  const { orderId } = useParams<{ orderId: string }>()
  const queryClient = useQueryClient()

  const orderQuery = useSellerOrderQuery(orderId)
  const order = orderQuery.data ?? null
  const customerQuery = useOrderCustomerQuery(order?.customerId)

  const [isUpdating, setIsUpdating] = useState(false)
  const [otpDialogOpen, setOtpDialogOpen] = useState(false)
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false)

  async function transition(newStatus: OrderStatus, extraFields: Partial<Order> = {}) {
    if (!order) return
    setIsUpdating(true)
    try {
      const statusHistory = appendStatusEvent(order.statusHistory, newStatus)
      await ordersRepository.updateStatus(order.id, newStatus, statusHistory, extraFields)

      const notification = buildCustomerNotification(order, newStatus, notificationsRepository.newId())
      if (notification) await notificationsRepository.create(notification)

      queryClient.invalidateQueries({ queryKey: ['orders', order.id] })
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.ordersSeller(order.shopId) })
    } finally {
      setIsUpdating(false)
    }
  }

  const transitionMutation = useMutation({
    mutationFn: async () => {
      if (!order) return
      const action = getPrimaryAction(order.status, order.fulfilmentMethod)
      if (!action) return
      if (action.requiresPickupOtpEntry) {
        setOtpDialogOpen(true)
        return
      }
      const extraFields: Partial<Order> =
        action.nextStatus === 'ready_for_pickup' ? { pickupOtp: generatePickupOtp() } : {}
      await transition(action.nextStatus, extraFields)
    },
  })

  const cancelMutation = useMutation({
    mutationFn: () => transition('cancelled'),
    onSuccess: () => setCancelDialogOpen(false),
  })

  function handleVerifyOtp(otp: string): { ok: boolean } {
    if (!order || order.pickupOtp !== otp) return { ok: false }
    transition('completed', { pickupVerifiedAt: new Date().toISOString() }).then(() => setOtpDialogOpen(false))
    return { ok: true }
  }

  const action = order ? getPrimaryAction(order.status, order.fulfilmentMethod) : null

  return (
    <>
      <SellerOrderDetailsView
        isLoading={orderQuery.isLoading}
        isError={orderQuery.isError}
        order={order}
        customer={customerQuery.data?.role === 'customer' ? customerQuery.data : null}
        action={action}
        canCancel={order ? canCancel(order.status) : false}
        onPrimaryAction={() => transitionMutation.mutate()}
        onCancel={() => setCancelDialogOpen(true)}
        isUpdating={isUpdating}
      />

      <CancelOrderDialog
        open={cancelDialogOpen}
        onOpenChange={setCancelDialogOpen}
        orderNumber={order?.orderNumber ?? null}
        onConfirm={() => cancelMutation.mutate()}
        isCancelling={cancelMutation.isPending}
      />

      <VerifyPickupOtpDialog
        open={otpDialogOpen}
        onOpenChange={setOtpDialogOpen}
        onVerify={handleVerifyOtp}
        isSubmitting={isUpdating}
      />
    </>
  )
}
