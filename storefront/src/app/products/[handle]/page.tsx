import { sdk, formatPrice, Product } from "@/lib/medusa"
import { notFound } from "next/navigation"
import Image from "next/image"
import AddToCartButton from "@/components/product/AddToCartButton"
import { Download, Star, Tag, Code2, Shield } from "lucide-react"

async function getProduct(handle: string): Promise<Product | null> {
  try {
    const { products } = await sdk.store.product.list({ handle })
    return (products[0] as Product) || null
  } catch {
    return null
  }
}

export default async function ProductDetailPage({ params }: { params: { handle: string } }) {
  const product = await getProduct(params.handle)
  if (!product) notFound()

  const defaultVariant = product.variants[0]
  const price = defaultVariant?.prices.find((p) => p.currency_code === "vnd")

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Preview Image */}
        <div className="bg-white rounded-sm p-4 flex items-center justify-center min-h-[350px]">
          {product.thumbnail ? (
            <Image src={product.thumbnail} alt={product.title} width={500} height={350} className="object-contain" />
          ) : (
            <div className="flex flex-col items-center text-gray-400">
              <Code2 className="w-20 h-20 mb-3" />
              <span>Không có ảnh preview</span>
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">{product.title}</h1>

          <div className="flex items-center gap-2 mb-4">
            <div className="flex text-yellow-400">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
            </div>
            <span className="text-sm text-gray-500">(120 đánh giá)</span>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {product.tags.map((tag) => (
              <span key={tag.value} className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded-full">
                <Tag className="w-3 h-3" />{tag.value}
              </span>
            ))}
          </div>

          {/* Price */}
          <div className="bg-primary-50 p-4 rounded-sm mb-4">
            <p className="text-3xl font-bold text-primary-500">
              {price ? formatPrice(price.amount) : "Liên hệ"}
            </p>
          </div>

          {/* Variants */}
          <div className="mb-4">
            <p className="text-sm font-medium text-gray-700 mb-2">Chọn gói license:</p>
            <div className="flex flex-col gap-2">
              {product.variants.map((variant) => (
                <label key={variant.id} className="flex items-center gap-3 p-3 border rounded-sm cursor-pointer hover:border-primary-500">
                  <input type="radio" name="variant" value={variant.id} defaultChecked={variant.id === defaultVariant?.id} />
                  <div>
                    <p className="font-medium text-sm">{variant.title}</p>
                    <p className="text-primary-500 text-sm font-bold">
                      {variant.prices.find(p => p.currency_code === "vnd")
                        ? formatPrice(variant.prices.find(p => p.currency_code === "vnd")!.amount)
                        : ""}
                    </p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <AddToCartButton variantId={defaultVariant?.id} />

          {/* Guarantees */}
          <div className="mt-4 space-y-2">
            {[
              { icon: Download, text: "Tải ngay sau thanh toán thành công" },
              { icon: Shield, text: "Đảm bảo hoàn tiền trong 7 ngày" },
              { icon: Code2, text: "Code sạch, có tài liệu hướng dẫn" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-sm text-gray-600">
                <Icon className="w-4 h-4 text-green-500" />
                {text}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="mt-8 bg-white p-6 rounded-sm">
        <h2 className="text-lg font-bold mb-3">Mô tả sản phẩm</h2>
        <p className="text-gray-600 leading-relaxed whitespace-pre-line">{product.description}</p>
      </div>
    </div>
  )
}
