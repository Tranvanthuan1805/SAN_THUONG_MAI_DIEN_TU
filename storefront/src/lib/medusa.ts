import Medusa from "@medusajs/js-sdk"

export const sdk = new Medusa({
  baseUrl: process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL || "http://localhost:9000",
  publishableKey: process.env.NEXT_PUBLIC_PUBLISHABLE_KEY,
})

export type Product = {
  id: string
  title: string
  description: string
  handle: string
  thumbnail: string | null
  tags: { value: string }[]
  variants: {
    id: string
    title: string
    prices: { currency_code: string; amount: number }[]
  }[]
  categories: { id: string; name: string; handle: string }[]
}

export type Cart = {
  id: string
  items: CartItem[]
  total: number
  subtotal: number
}

export type CartItem = {
  id: string
  title: string
  quantity: number
  unit_price: number
  thumbnail: string | null
  variant: { id: string; title: string }
}

export function formatPrice(amount: number, currency = "vnd"): string {
  if (currency === "vnd") {
    return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(amount)
  }
  return new Intl.NumberFormat("en-US", { style: "currency", currency: currency.toUpperCase() }).format(amount / 100)
}
