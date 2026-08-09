import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Cart, CartItem, AppliedCoupon, FulfilmentMethod } from '@types'

interface CartState extends Cart {
  addItem: (item: CartItem) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  applyCoupon: (coupon: AppliedCoupon) => void
  removeCoupon: () => void
  setFulfilmentMethod: (method: FulfilmentMethod) => void
  clearCart: () => void
}

const initialState: Cart = {
  shopId: null,
  items: [],
  coupon: null,
  fulfilmentMethod: null,
}

/**
 * Cart is scoped to a single shop (see Cart type doc). Adding an item
 * from a different shop replaces the cart rather than mixing shops —
 * the container calling addItem is responsible for confirming that
 * with the user before calling it.
 */
export const useCartStore = create<CartState>()(
  persist<CartState>(
    (set, get) => ({
      ...initialState,

      addItem: (item) => {
        const state = get()
        const isDifferentShop = state.shopId && state.shopId !== item.shopId
        const items = isDifferentShop ? [] : [...state.items]

        const existingIndex = items.findIndex((i) => i.productId === item.productId)
        if (existingIndex >= 0) {
          const existing = items[existingIndex]!
          items[existingIndex] = {
            ...existing,
            quantity: Math.min(existing.quantity + item.quantity, existing.maxStock),
          }
        } else {
          items.push(item)
        }

        set({
          shopId: item.shopId,
          items,
          coupon: isDifferentShop ? null : state.coupon,
        })
      },

      removeItem: (productId) => {
        const items = get().items.filter((i) => i.productId !== productId)
        set({ items, shopId: items.length ? get().shopId : null })
      },

      updateQuantity: (productId, quantity) => {
        const items = get().items.map((i) =>
          i.productId === productId
            ? { ...i, quantity: Math.max(1, Math.min(quantity, i.maxStock)) }
            : i
        )
        set({ items })
      },

      applyCoupon: (coupon) => set({ coupon }),
      removeCoupon: () => set({ coupon: null }),
      setFulfilmentMethod: (method) => set({ fulfilmentMethod: method }),
      clearCart: () => set(initialState),
    }),
    { name: 'v1_cart' }
  )
)
