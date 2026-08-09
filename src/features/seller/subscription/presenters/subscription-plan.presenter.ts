import type { SellerSubscription, SubscriptionPlan, SubscriptionPlanId } from '@types'
import { formatPaiseToRupees } from '@lib/format'

export interface PlanCardData {
  id: SubscriptionPlanId
  name: string
  priceLabel: string
  features: string[]
  isCurrent: boolean
  rank: number
}

const PLAN_RANK: Record<SubscriptionPlanId, number> = { starter: 0, growth: 1, premium: 2 }

export function mapPlansToCardData(
  plans: SubscriptionPlan[],
  currentPlanId: SubscriptionPlanId | null
): PlanCardData[] {
  return plans.map((plan) => ({
    id: plan.id,
    name: plan.name,
    priceLabel: `${formatPaiseToRupees(plan.priceInPaise)}/mo`,
    features: plan.features,
    isCurrent: plan.id === currentPlanId,
    rank: PLAN_RANK[plan.id],
  }))
}

export interface CurrentPlanStatus {
  hasActivePlan: boolean
  planName: string | null
  isExpired: boolean
  daysRemaining: number
  expiryLabel: string | null
}

export function computeCurrentPlanStatus(
  subscription: SellerSubscription | null,
  plans: SubscriptionPlan[]
): CurrentPlanStatus {
  if (!subscription) {
    return { hasActivePlan: false, planName: null, isExpired: false, daysRemaining: 0, expiryLabel: null }
  }

  const plan = plans.find((p) => p.id === subscription.planId)
  const expiresAt = new Date(subscription.expiresAt)
  const now = new Date()
  const isExpired = expiresAt <= now
  const daysRemaining = Math.max(0, Math.ceil((expiresAt.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)))

  return {
    hasActivePlan: !isExpired,
    planName: plan?.name ?? subscription.planId,
    isExpired,
    daysRemaining,
    expiryLabel: expiresAt.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
  }
}
