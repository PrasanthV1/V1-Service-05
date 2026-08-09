import { collection, getDocs, query, where } from 'firebase/firestore'
import { db } from '@services/firebase'
import type { Coupon } from '@types'

const COUPONS_COLLECTION = 'coupons'

export type CouponValidationResult =
  | { ok: true; coupon: Coupon }
  | { ok: false; reason: 'not_found' | 'expired' | 'below_minimum' }

export const couponsRepository = {
  /**
   * Coupons are shop-scoped (offer tools are a Growth+ subscription
   * feature — see Phase 14). Codes are matched case-insensitively.
   */
  async validate(
    shopId: string,
    code: string,
    subtotalInPaise: number
  ): Promise<CouponValidationResult> {
    const q = query(
      collection(db, COUPONS_COLLECTION),
      where('shopId', '==', shopId),
      where('code', '==', code.trim().toUpperCase()),
      where('isActive', '==', true)
    )
    const snapshot = await getDocs(q)
    const coupon = snapshot.docs[0]?.data() as Coupon | undefined

    if (!coupon) return { ok: false, reason: 'not_found' }

    const now = Date.now()
    if (now < new Date(coupon.validFrom).getTime() || now > new Date(coupon.validUntil).getTime()) {
      return { ok: false, reason: 'expired' }
    }
    if (subtotalInPaise < coupon.minOrderInPaise) {
      return { ok: false, reason: 'below_minimum' }
    }

    return { ok: true, coupon }
  },
}
