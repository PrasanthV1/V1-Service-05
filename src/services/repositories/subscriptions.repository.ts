import { collection, doc, getDoc, getDocs, limit as fsLimit, orderBy, query, serverTimestamp, setDoc, where } from 'firebase/firestore'
import { db } from '@services/firebase'
import type { SellerSubscription, SubscriptionInvoice, SubscriptionPlanId } from '@types'

const SUBSCRIPTIONS_COLLECTION = 'seller_subscriptions'
const INVOICES_COLLECTION = 'subscription_invoices'

function addOneMonth(date: Date): Date {
  const next = new Date(date)
  next.setMonth(next.getMonth() + 1)
  return next
}

export const subscriptionsRepository = {
  async getCurrent(sellerId: string): Promise<SellerSubscription | null> {
    const snap = await getDoc(doc(db, SUBSCRIPTIONS_COLLECTION, sellerId))
    return snap.exists() ? (snap.data() as SellerSubscription) : null
  },

  async getInvoices(sellerId: string, maxResults = 24): Promise<SubscriptionInvoice[]> {
    const q = query(
      collection(db, INVOICES_COLLECTION),
      where('sellerId', '==', sellerId),
      orderBy('paidAt', 'desc'),
      fsLimit(maxResults)
    )
    const snapshot = await getDocs(q)
    return snapshot.docs.map((d) => d.data() as SubscriptionInvoice)
  },

  /**
   * Subscribing and renewing are the same underlying write: set the
   * subscription doc to `active` with a fresh one-month expiry, and
   * append a paid invoice. Renewing before the current plan expires
   * extends from the existing expiry date rather than from today, so
   * a seller who renews early doesn't lose the days they already paid
   * for.
   */
  async subscribeOrRenew(
    sellerId: string,
    planId: SubscriptionPlanId,
    amountInPaise: number
  ): Promise<{ subscription: SellerSubscription; invoice: SubscriptionInvoice }> {
    const existing = await this.getCurrent(sellerId)
    const now = new Date()
    const isSamePlanStillActive =
      existing?.planId === planId && existing.status === 'active' && new Date(existing.expiresAt) > now

    const startFrom = isSamePlanStillActive ? new Date(existing!.expiresAt) : now
    const expiresAt = addOneMonth(startFrom)

    const subscription: SellerSubscription = {
      sellerId,
      planId,
      status: 'active',
      startedAt: isSamePlanStillActive ? existing!.startedAt : now.toISOString(),
      expiresAt: expiresAt.toISOString(),
      autoRenew: false,
    }

    const invoiceRef = doc(collection(db, INVOICES_COLLECTION))
    const invoice: SubscriptionInvoice = {
      id: invoiceRef.id,
      sellerId,
      planId,
      amountInPaise,
      status: 'paid',
      paidAt: now.toISOString(),
      invoiceUrl: null,
    }

    await setDoc(doc(db, SUBSCRIPTIONS_COLLECTION, sellerId), { ...subscription, updatedAt: serverTimestamp() })
    await setDoc(invoiceRef, invoice)

    return { subscription, invoice }
  },
}
