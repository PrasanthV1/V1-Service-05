import {
  collection,
  doc,
  getDocs,
  limit as fsLimit,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  where,
} from 'firebase/firestore'
import { db } from '@services/firebase'
import { V_COINS_RULES } from '@config/constants'
import type { CoinEarnReason, CoinTransaction } from '@types'

const TRANSACTIONS_COLLECTION = 'coin_transactions'
const USERS_COLLECTION = 'users'

export class InsufficientCoinsError extends Error {
  constructor() {
    super('Not enough V Coins for this redemption.')
    this.name = 'InsufficientCoinsError'
  }
}

export const coinsRepository = {
  newId(): string {
    return doc(collection(db, TRANSACTIONS_COLLECTION)).id
  },

  async getTransactions(customerId: string, maxResults = 50): Promise<CoinTransaction[]> {
    const q = query(
      collection(db, TRANSACTIONS_COLLECTION),
      where('customerId', '==', customerId),
      orderBy('createdAt', 'desc'),
      fsLimit(maxResults)
    )
    const snapshot = await getDocs(q)
    return snapshot.docs.map((d) => d.data() as CoinTransaction)
  },

  /**
   * Awards coins atomically: increments the user's `vCoinsBalance` and
   * writes a ledger entry in the same Firestore transaction, so the
   * running balance can never drift from the transaction history.
   */
  async earn(
    customerId: string,
    amount: number,
    reason: CoinEarnReason,
    options: { relatedOrderId?: string } = {}
  ): Promise<void> {
    if (amount <= 0) return
    const userRef = doc(db, USERS_COLLECTION, customerId)
    const txnRef = doc(db, TRANSACTIONS_COLLECTION, this.newId())
    const expiresAt = new Date()
    expiresAt.setDate(expiresAt.getDate() + V_COINS_RULES.coinExpiryDays)

    await runTransaction(db, async (transaction) => {
      const userSnap = await transaction.get(userRef)
      if (!userSnap.exists()) return
      const currentBalance = (userSnap.data().vCoinsBalance as number) ?? 0

      transaction.update(userRef, { vCoinsBalance: currentBalance + amount, updatedAt: serverTimestamp() })
      transaction.set(txnRef, {
        id: txnRef.id,
        customerId,
        type: 'earned',
        amount,
        reason,
        relatedOrderId: options.relatedOrderId ?? null,
        expiresAt: expiresAt.toISOString(),
        createdAt: new Date().toISOString(),
      } satisfies CoinTransaction)
    })
  },

  /** Redeems coins atomically; throws InsufficientCoinsError if the balance is too low. */
  async redeem(customerId: string, amount: number, options: { relatedOrderId?: string } = {}): Promise<void> {
    if (amount <= 0) return
    const userRef = doc(db, USERS_COLLECTION, customerId)
    const txnRef = doc(db, TRANSACTIONS_COLLECTION, this.newId())

    await runTransaction(db, async (transaction) => {
      const userSnap = await transaction.get(userRef)
      if (!userSnap.exists()) throw new Error('User not found')
      const currentBalance = (userSnap.data().vCoinsBalance as number) ?? 0
      if (currentBalance < amount) throw new InsufficientCoinsError()

      transaction.update(userRef, { vCoinsBalance: currentBalance - amount, updatedAt: serverTimestamp() })
      transaction.set(txnRef, {
        id: txnRef.id,
        customerId,
        type: 'redeemed',
        amount,
        reason: 'redemption',
        relatedOrderId: options.relatedOrderId ?? null,
        expiresAt: null,
        createdAt: new Date().toISOString(),
      } satisfies CoinTransaction)
    })
  },

  async hasClaimedDailyLoginToday(customerId: string): Promise<boolean> {
    const startOfToday = new Date()
    startOfToday.setHours(0, 0, 0, 0)

    const q = query(
      collection(db, TRANSACTIONS_COLLECTION),
      where('customerId', '==', customerId),
      where('reason', '==', 'daily_login'),
      where('createdAt', '>=', startOfToday.toISOString()),
      fsLimit(1)
    )
    const snapshot = await getDocs(q)
    return !snapshot.empty
  },
}
