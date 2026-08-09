import { useMemo, useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useAuthStore } from '@store'
import { ordersRepository, notificationsRepository } from '@services/repositories'
import { QUERY_KEYS } from '@config/constants'
import type { Order, OrderStatus } from '@types'
import { SellerOrdersListView } from '../views/SellerOrdersListView'
import { useSellerOrdersManagementQuery } from './useSellerOrdersQueries'
import {
  appendStatusEvent,
  buildCustomerNotification,
  canCancel,
  generatePickupOtp,
  getPrimaryAction,
  getSellerStatusGroup,
  mapOrderToSellerListItemData,
  type SellerAction,
  type SellerOrderListItemData,
  type SellerStatusGroup,
} from '../presenters'

export function SellerOrdersListContainer() {
  const user = useAuthStore((state) => state.user)
  const shopId = user?.role === 'seller' ? user.shopId : null
  const queryClient = useQueryClient()

  const ordersQuery = useSellerOrdersManagementQuery(shopId)
  const [activeGroup, setActiveGroup] = useState<SellerStatusGroup | 'all'>('all')
  const [updatingOrderId, setUpdatingOrderId] = useState<string | null>(null)
  const [cancelTargetId, setCancelTargetId] = useState<string | null>(null)
  const [otpDialogOrderId, setOtpDialogOrderId] = useState<string | null>(null)

  const ordersById = useMemo(() => {
    const map = new Map<string, Order>()
    for (const order of ordersQuery.data ?? []) map.set(order.id, order)
    return map
  }, [ordersQuery.data])

  function invalidate() {
    queryClient.invalidateQueries({ queryKey: QUERY_KEYS.ordersSeller(shopId ?? '') })
  }

  async function transition(order: Order, newStatus: OrderStatus, extraFields: Partial<Order> = {}) {
    setUpdatingOrderId(order.id)
    try {
      const statusHistory = appendStatusEvent(order.statusHistory, newStatus)
      await ordersRepository.updateStatus(order.id, newStatus, statusHistory, extraFields)

      const notification = buildCustomerNotification(order, newStatus, notificationsRepository.newId())
      if (notification) await notificationsRepository.create(notification)

      invalidate()
    } finally {
      setUpdatingOrderId(null)
    }
  }

  const transitionMutation = useMutation({
    mutationFn: async (order: Order) => {
      const action = getPrimaryAction(order.status, order.fulfilmentMethod)
      if (!action) return
      if (action.requiresPickupOtpEntry) {
        setOtpDialogOrderId(order.id)
        return
      }
      const extraFields: Partial<Order> =
        action.nextStatus === 'ready_for_pickup' ? { pickupOtp: generatePickupOtp() } : {}
      await transition(order, action.nextStatus, extraFields)
    },
  })

  const cancelMutation = useMutation({
    mutationFn: async (orderId: string) => {
      const order = ordersById.get(orderId)
      if (!order) return
      await transition(order, 'cancelled')
    },
    onSuccess: () => setCancelTargetId(null),
  })

  const verifyOtpMutation = useMutation({
    mutationFn: async (order: Order) => {
      await transition(order, 'completed', { pickupVerifiedAt: new Date().toISOString() })
    },
    onSuccess: () => setOtpDialogOrderId(null),
  })

  const allRows = useMemo(
    () => (ordersQuery.data ?? []).map(mapOrderToSellerListItemData),
    [ordersQuery.data]
  )

  const filteredRows = useMemo(() => {
    if (activeGroup === 'all') return allRows
    return allRows.filter((order) => getSellerStatusGroup(order.status) === activeGroup)
  }, [allRows, activeGroup])

  const counts = useMemo(() => {
    const result: Partial<Record<SellerStatusGroup | 'all', number>> = { all: allRows.length }
    for (const row of allRows) {
      const group = getSellerStatusGroup(row.status)
      result[group] = (result[group] ?? 0) + 1
    }
    return result
  }, [allRows])

  function getAction(row: SellerOrderListItemData): SellerAction | null {
    return getPrimaryAction(row.status, row.fulfilmentMethod)
  }

  function handlePrimaryAction(row: SellerOrderListItemData) {
    const order = ordersById.get(row.id)
    if (order) transitionMutation.mutate(order)
  }

  function handleVerifyOtp(otp: string): { ok: boolean } {
    const order = otpDialogOrderId ? ordersById.get(otpDialogOrderId) : null
    if (!order || order.pickupOtp !== otp) return { ok: false }
    verifyOtpMutation.mutate(order)
    return { ok: true }
  }

  const cancelTarget = cancelTargetId ? ordersById.get(cancelTargetId) ?? null : null

  return (
    <SellerOrdersListView
      isLoading={ordersQuery.isLoading}
      isError={ordersQuery.isError}
      onRetry={() => ordersQuery.refetch()}
      orders={filteredRows}
      counts={counts}
      activeGroup={activeGroup}
      onGroupChange={setActiveGroup}
      getAction={getAction}
      canCancel={(row) => canCancel(row.status)}
      onPrimaryAction={handlePrimaryAction}
      updatingOrderId={updatingOrderId}
      cancelTargetId={cancelTargetId}
      cancelTargetNumber={cancelTarget?.orderNumber ?? null}
      onRequestCancel={(row) => setCancelTargetId(row.id)}
      onCancelDialogChange={(open) => !open && setCancelTargetId(null)}
      onConfirmCancel={() => cancelTargetId && cancelMutation.mutate(cancelTargetId)}
      isCancelling={cancelMutation.isPending}
      otpDialogOpen={Boolean(otpDialogOrderId)}
      onOtpDialogChange={(open) => !open && setOtpDialogOrderId(null)}
      onVerifyOtp={handleVerifyOtp}
      isCompletingPickup={verifyOtpMutation.isPending}
    />
  )
}
