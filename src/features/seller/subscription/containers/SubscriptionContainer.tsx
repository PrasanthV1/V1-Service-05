import { useMemo, useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useAuthStore } from '@store'
import { subscriptionsRepository, usersRepository } from '@services/repositories'
import { openRazorpayCheckout, isPaymentConfigured } from '@services/payment'
import { SUBSCRIPTION_PLANS } from '@config/constants'
import type { SubscriptionPlanId } from '@types'
import { SubscriptionView } from '../views/SubscriptionView'
import { useCurrentSubscriptionQuery, useSubscriptionInvoicesQuery } from './useSubscriptionQueries'
import { mapPlansToCardData, computeCurrentPlanStatus, mapInvoiceToRowData, type InvoiceRowData } from '../presenters'

export function SubscriptionContainer() {
  const user = useAuthStore((state) => state.user)
  const setUser = useAuthStore((state) => state.setUser)
  const sellerId = user?.role === 'seller' ? user.uid : null
  const queryClient = useQueryClient()

  const subscriptionQuery = useCurrentSubscriptionQuery(sellerId)
  const invoicesQuery = useSubscriptionInvoicesQuery(sellerId)

  const [processingPlanId, setProcessingPlanId] = useState<SubscriptionPlanId | null>(null)
  const [actionError, setActionError] = useState<string | null>(null)
  const [selectedInvoice, setSelectedInvoice] = useState<InvoiceRowData | null>(null)

  const planStatus = useMemo(
    () => computeCurrentPlanStatus(subscriptionQuery.data ?? null, SUBSCRIPTION_PLANS),
    [subscriptionQuery.data]
  )

  const planCards = useMemo(
    () =>
      mapPlansToCardData(
        SUBSCRIPTION_PLANS,
        subscriptionQuery.data?.status === 'active' ? subscriptionQuery.data.planId : null
      ),
    [subscriptionQuery.data]
  )

  const invoices = useMemo(() => (invoicesQuery.data ?? []).map(mapInvoiceToRowData), [invoicesQuery.data])

  const purchaseMutation = useMutation({
    mutationFn: async (planId: SubscriptionPlanId) => {
      if (!sellerId || !user) throw new Error('Not signed in')
      const plan = SUBSCRIPTION_PLANS.find((p) => p.id === planId)
      if (!plan) throw new Error('Unknown plan')

      if (!isPaymentConfigured) {
        throw new Error('Online payments aren\u2019t set up yet. Please try again once payments are configured.')
      }

      await openRazorpayCheckout({
        amountInPaise: plan.priceInPaise,
        name: 'V1 Service',
        description: `${plan.name} plan — monthly subscription`,
        prefill: { name: user.displayName, email: user.email, contact: user.phone ?? undefined },
      })

      const { subscription } = await subscriptionsRepository.subscribeOrRenew(sellerId, planId, plan.priceInPaise)
      await usersRepository.updateSubscriptionInfo(sellerId, subscription.planId, subscription.expiresAt)
      return subscription
    },
    onSuccess: (subscription) => {
      if (user?.role === 'seller') {
        setUser({ ...user, subscriptionPlan: subscription.planId, subscriptionExpiresAt: subscription.expiresAt })
      }
      queryClient.invalidateQueries({ queryKey: ['subscription', sellerId ?? ''] })
      queryClient.invalidateQueries({ queryKey: ['subscription', 'invoices', sellerId ?? ''] })
      setProcessingPlanId(null)
    },
    onError: (error) => {
      setActionError(error instanceof Error ? error.message : 'Payment could not be completed.')
      setProcessingPlanId(null)
    },
  })

  function handleSelectPlan(planId: SubscriptionPlanId) {
    setActionError(null)
    setProcessingPlanId(planId)
    purchaseMutation.mutate(planId)
  }

  function handleRenew() {
    const currentPlanId = subscriptionQuery.data?.planId ?? 'starter'
    handleSelectPlan(currentPlanId)
  }

  return (
    <SubscriptionView
      isLoading={subscriptionQuery.isLoading}
      isError={subscriptionQuery.isError}
      onRetry={() => subscriptionQuery.refetch()}
      planStatus={planStatus}
      onRenew={handleRenew}
      isRenewing={purchaseMutation.isPending && processingPlanId === subscriptionQuery.data?.planId}
      plans={planCards}
      onSelectPlan={handleSelectPlan}
      processingPlanId={processingPlanId}
      invoices={invoices}
      invoicesLoading={invoicesQuery.isLoading}
      selectedInvoice={selectedInvoice}
      onSelectInvoice={setSelectedInvoice}
      actionError={actionError}
    />
  )
}
