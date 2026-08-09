import { ShoppingBag, Clock, Wallet, Package, AlertTriangle } from 'lucide-react'
import { Skeleton } from '@components/ui'
import { ErrorState } from '@components/common'
import type { ShopVerificationStatus, Order } from '@types'
import { MetricCard, RevenueChart, VerificationBanner, RecentOrdersList } from '../components'
import type { DashboardMetrics } from '../presenters'

interface SellerDashboardViewProps {
  isLoading: boolean
  isError: boolean
  onRetry: () => void
  shopName: string | null
  verificationStatus: ShopVerificationStatus | null
  metrics: DashboardMetrics | null
  recentOrders: Order[]
}

export function SellerDashboardView({
  isLoading,
  isError,
  onRetry,
  shopName,
  verificationStatus,
  metrics,
  recentOrders,
}: SellerDashboardViewProps) {
  if (isLoading) {
    return (
      <div className="flex flex-col gap-4">
        <Skeleton className="h-8 w-48 rounded-lg" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-24 rounded-2xl" />
          ))}
        </div>
        <Skeleton className="h-56 w-full rounded-2xl" />
      </div>
    )
  }

  if (isError || !metrics) {
    return <ErrorState title="Couldn't load your dashboard" onRetry={onRetry} />
  }

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="font-display text-xl font-bold text-foreground">
          {shopName ? `Welcome back, ${shopName}` : 'Welcome back'}
        </h1>
        <p className="text-sm text-muted-foreground">Here&apos;s how your shop is doing today.</p>
      </div>

      {verificationStatus && <VerificationBanner status={verificationStatus} />}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <MetricCard icon={ShoppingBag} label="Today's Orders" value={String(metrics.todaysOrdersCount)} />
        <MetricCard
          icon={Clock}
          label="Pending Orders"
          value={String(metrics.pendingOrdersCount)}
          tone={metrics.pendingOrdersCount > 0 ? 'warning' : 'default'}
        />
        <MetricCard icon={Wallet} label="Today's Revenue" value={metrics.todaysRevenueLabel} />
        <MetricCard icon={Package} label="Active Products" value={String(metrics.activeProductsCount)} />
      </div>

      {metrics.lowStockCount > 0 && (
        <div className="flex items-center gap-3 rounded-2xl bg-warning/10 p-4 text-sm font-medium text-warning">
          <AlertTriangle className="h-5 w-5 shrink-0" />
          {metrics.lowStockCount} product{metrics.lowStockCount !== 1 ? 's are' : ' is'} running low on stock.
        </div>
      )}

      <RevenueChart data={metrics.last7DaysRevenue} />

      <div className="rounded-2xl border border-border bg-card p-4">
        <h2 className="mb-3 font-display text-sm font-semibold text-foreground">Recent Orders</h2>
        <RecentOrdersList orders={recentOrders} />
      </div>
    </div>
  )
}
