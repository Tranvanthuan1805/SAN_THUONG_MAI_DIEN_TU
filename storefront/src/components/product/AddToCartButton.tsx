"use client"
import { useState } from "react"
import { sdk } from "@/lib/medusa"
import { useCartStore } from "@/lib/cart-store"
import { ShoppingCart, Check, Loader2 } from "lucide-react"

type Props = { variantId?: string }

export default function AddToCartButton({ variantId }: Props) {
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle")
  const { cartId, setCartId, setItemCount } = useCartStore()

  const handleAddToCart = async () => {
    if (!variantId) return
    setStatus("loading")

    try {
      let currentCartId = cartId
      if (!currentCartId) {
        const { cart } = await sdk.store.cart.create({})
        currentCartId = cart.id
        setCartId(currentCartId)
      }

      await sdk.store.cart.createLineItem(currentCartId, {
        variant_id: variantId,
        quantity: 1,
      })

      const { cart } = await sdk.store.cart.retrieve(currentCartId)
      setItemCount(cart.items?.length || 0)
      setStatus("done")
      setTimeout(() => setStatus("idle"), 2000)
    } catch {
      setStatus("idle")
    }
  }

  return (
    <button
      onClick={handleAddToCart}
      disabled={status !== "idle"}
      className="btn-primary w-full flex items-center justify-center gap-2 py-3 text-base disabled:opacity-70"
    >
      {status === "loading" && <Loader2 className="w-5 h-5 animate-spin" />}
      {status === "done" && <Check className="w-5 h-5" />}
      {status === "idle" && <ShoppingCart className="w-5 h-5" />}
      {status === "loading" ? "Đang thêm..." : status === "done" ? "Đã thêm vào giỏ!" : "Thêm vào giỏ hàng"}
    </button>
  )
}
