import type { Order, Product } from '@types'
import { formatPaiseToRupees } from '@lib/format'

const PENDING_STATUSES = new Set<Order['status']>(['placed', 'accepted', 'preparing'])
const REVENUE_COUNTED_STATUSES = new Set<Order['status']>([
  'accepted',
  'preparing',
  'ready_for_pickup',
  'out_for_delivery',
  'completed',
])

function isSameDay(isoA: string, isoB: string): boolean {
  return isoA.slice(0, 10) === isoB.slice(0, 10)
}

export interface RevenueDayPoint {
  dateLabel: string
  valueInPaise: number
}

export interface DashboardMetrics {
  todaysOrdersCount: number
  pendingOrdersCount: number
  todaysRevenueLabel: string
  totalRevenueLabel: string
  productsCount: number
  activeProductsCount: number
  lowStockCount: number
  last7DaysRevenue: RevenueDayPoint[]
}

export function computeDashboardMetrics(orders: Order[], products: Product[]): DashboardMetrics {
  const todayIso = new Date().toISOString()

  const todaysOrders = orders.filter((o) => isSameDay(o.createdAt, todayIso))
  const pendingOrders = orders.filter((o) => PENDING_STATUSES.has(o.status))
  const revenueOrders = orders.filter((o) => REVENUE_COUNTED_STATUSES.has(o.status))

  const todaysRevenueInPaise = revenueOrders
    .filter((o) => isSameDay(o.createdAt, todayIso))
    .reduce((sum, o) => sum + o.totalInPaise, 0)

  const totalRevenueInPaise = revenueOrders.reduce((sum, o) => sum + o.totalInPaise, 0)

  const last7DaysRevenue: RevenueDayPoint[] = Array.from({ length: 7 }).map((_, index) => {
    const date = new Date()
    date.setDate(date.getDate() - (6 - index))
    const iso = date.toISOString()
    const valueInPaise = revenueOrders
      .filter((o) => isSameDay(o.createdAt, iso))
      .reduce((sum, o) => sum + o.totalInPaise, 0)

    return {
      dateLabel: date.toLocaleDateString('en-IN', { weekday: 'short' }),
      valueInPaise,
    }
  })

  return {
    todaysOrdersCount: todaysOrders.length,
    pendingOrdersCount: pendingOrders.length,
    todaysRevenueLabel: formatPaiseToRupees(todaysRevenueInPaise),
    totalRevenueLabel: formatPaiseToRupees(totalRevenueInPaise),
    productsCount: products.length,
    activeProductsCount: products.filter((p) => p.isActive).length,
    lowStockCount: products.filter((p) => p.isActive && p.stockQuantity > 0 && p.stockQuantity <= 5).length,
    last7DaysRevenue,
  }
}
