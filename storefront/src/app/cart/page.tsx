"use client"
import { useState, useEffect } from "react"
import { sdk, formatPrice, Cart } from "@/lib/medusa"
import { useCartStore } from "@/lib/cart-store"
import { Trash2, ShoppingCart } from "lucide-react"
import Link from "next/link"

export default function CartPage() {
  const { cartId } = useCartStore()
  const [cart, setCart] = useState<Cart | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!cartId) { setLoading(false); return }
    sdk.store.cart.retrieve(cartId).then(({ cart }) => {
      setCart(cart as Cart)
      setLoading(false)
    })
  }, [cartId])

  const removeItem = async (itemId: string) => {
    if (!cartId) return
    await sdk.store.cart.deleteLineItem(cartId, itemId)
    const { cart: updated } = await sdk.store.cart.retrieve(cartId)
    setCart(updated as Cart)
  }

  if (loading) return <div className="flex justify-center items-center min-h-[60vh]"><p>Đang tải...</p></div>

  if (!cart || cart.items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <ShoppingCart className="w-20 h-20 mx-auto text-gray-300 mb-4" />
        <h1 className="text-xl font-bold text-gray-700 mb-2">Giỏ hàng trống</h1>
        <p className="text-gray-500 mb-6">Hãy thêm source code vào giỏ hàng để tiếp tục</p>
        <Link href="/products" className="btn-primary">Khám phá source code</Link>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Giỏ hàng ({cart.items.length} sản phẩm)</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-3">
          {cart.items.map((item) => (
            <div key={item.id} className="bg-white p-4 rounded-sm flex items-center gap-4">
              <div className="flex-1">
                <p className="font-medium text-gray-800">{item.title}</p>
                <p className="text-sm text-gray-500">{item.variant.title}</p>
                <p className="text-primary-500 font-bold mt-1">{formatPrice(item.unit_price)}</p>
              </div>
              <button onClick={() => removeItem(item.id)} className="text-gray-400 hover:text-red-500 transition-colors">
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>

        <div className="bg-white p-4 rounded-sm h-fit sticky top-4">
          <h2 className="font-bold text-gray-800 mb-4">Tóm tắt đơn hàng</h2>
          <div className="space-y-2 text-sm mb-4">
            <div className="flex justify-between"><span>Tạm tính</span><span>{formatPrice(cart.subtotal)}</span></div>
            <div className="flex justify-between font-bold text-base pt-2 border-t">
              <span>Tổng cộng</span>
              <span className="text-primary-500">{formatPrice(cart.total)}</span>
            </div>
          </div>
          <Link href="/checkout" className="btn-primary w-full text-center block">Thanh toán</Link>
        </div>
      </div>
    </div>
  )
}
