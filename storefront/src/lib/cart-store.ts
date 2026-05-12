"use client"
import { create } from "zustand"
import { persist } from "zustand/middleware"

type CartStore = {
  cartId: string | null
  itemCount: number
  setCartId: (id: string) => void
  setItemCount: (count: number) => void
  clearCart: () => void
}

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      cartId: null,
      itemCount: 0,
      setCartId: (id) => set({ cartId: id }),
      setItemCount: (count) => set({ itemCount: count }),
      clearCart: () => set({ cartId: null, itemCount: 0 }),
    }),
    { name: "marketplace-cart" }
  )
)
