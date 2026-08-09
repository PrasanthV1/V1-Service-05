import { ClipboardList } from 'lucide-react'
import { Skeleton } from '@components/ui'
import { EmptyState, ErrorState } from '@components/common'
import { SellerStatusTabs, SellerOrderListItem, VerifyPickupOtpDialog, CancelOrderDialog } from '../components'
import type { SellerAction, SellerOrderListItemData, SellerStatusGroup } from '../presenters'

interface SellerOrdersListViewProps {
  isLoading: boolean
  isError: boolean
  onRetry: () => void
  orders: SellerOrderListItemData[]
  counts: Partial<Record<SellerStatusGroup | 'all', number>>
  activeGroup: SellerStatusGroup | 'all'
  onGroupChange: (group: SellerStatusGroup | 'all') => void

  getAction: (order: SellerOrderListItemData) => SellerAction | null
  canCancel: (order: SellerOrderListItemData) => boolean
  onPrimaryAction: (order: SellerOrderListItemData) => void
  updatingOrderId: string | null

  cancelTargetId: string | null
  cancelTargetNumber: string | null
  onRequestCancel: (order: SellerOrderListItemData) => void
  onCancelDialogChange: (open: boolean) => void
  onConfirmCancel: () => void
  isCancelling: boolean

  otpDialogOpen: boolean
  onOtpDialogChange: (open: boolean) => void
  onVerifyOtp: (otp: string) => { ok: boolean }
  isCompletingPickup: boolean
}

export function SellerOrdersListView({
  isLoading,
  isError,
  onRetry,
  orders,
  counts,
  activeGroup,
  onGroupChange,
  getAction,
  canCancel,
  onPrimaryAction,
  updatingOrderId,
  cancelTargetId,
  cancelTargetNumber,
  onRequestCancel,
  onCancelDialogChange,
  onConfirmCancel,
  isCancelling,
  otpDialogOpen,
  onOtpDialogChange,
  onVerifyOtp,
  isCompletingPickup,
}: SellerOrdersListViewProps) {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="font-display text-lg font-bold text-foreground">Orders</h1>
        <p className="text-sm text-muted-foreground">Manage incoming and active orders.</p>
      </div>

      <SellerStatusTabs active={activeGroup} onChange={onGroupChange} counts={counts} />

      {isLoading ? (
        <div className="flex flex-col gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-28 w-full rounded-2xl" />
          ))}
        </div>
      ) : isError ? (
        <ErrorState title="Couldn't load orders" onRetry={onRetry} />
      ) : orders.length === 0 ? (
        <EmptyState icon={<ClipboardList className="h-8 w-8" />} title="No orders here" description="Orders will show up here as customers place them." />
      ) : (
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          {orders.map((order) => (
            <SellerOrderListItem
              key={order.id}
              order={order}
              action={getAction(order)}
              canCancel={canCancel(order)}
              onPrimaryAction={() => onPrimaryAction(order)}
              onCancel={() => onRequestCancel(order)}
              isUpdating={updatingOrderId === order.id}
            />
          ))}
        </div>
      )}

      <CancelOrderDialog
        open={Boolean(cancelTargetId)}
        onOpenChange={onCancelDialogChange}
        orderNumber={cancelTargetNumber}
        onConfirm={onConfirmCancel}
        isCancelling={isCancelling}
      />

      <VerifyPickupOtpDialog
        open={otpDialogOpen}
        onOpenChange={onOtpDialogChange}
        onVerify={onVerifyOtp}
        isSubmitting={isCompletingPickup}
      />
    </div>
  )
}
