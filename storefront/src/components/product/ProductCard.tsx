import Link from "next/link"
import Image from "next/image"
import { formatPrice, Product } from "@/lib/medusa"
import { Star, Download, Tag } from "lucide-react"

type Props = { product: Product }

export default function ProductCard({ product }: Props) {
  const defaultVariant = product.variants[0]
  const price = defaultVariant?.prices.find((p) => p.currency_code === "vnd")

  return (
    <Link href={`/products/${product.handle}`} className="card block group">
      {/* Thumbnail */}
      <div className="relative overflow-hidden aspect-[4/3] bg-gray-100">
        {product.thumbnail ? (
          <Image
            src={product.thumbnail}
            alt={product.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-5xl bg-gradient-to-br from-blue-50 to-indigo-100">
            💻
          </div>
        )}
        <div className="absolute top-2 left-2">
          {product.tags.slice(0, 1).map((tag) => (
            <span key={tag.value} className="bg-primary-500 text-white text-xs px-2 py-0.5 rounded-full">
              {tag.value}
            </span>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-3">
        <h3 className="text-sm font-medium text-gray-800 line-clamp-2 mb-2 group-hover:text-primary-500 transition-colors">
          {product.title}
        </h3>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-2">
          {product.tags.slice(0, 3).map((tag) => (
            <span key={tag.value} className="text-xs text-gray-400 bg-gray-50 px-1.5 py-0.5 rounded">
              #{tag.value}
            </span>
          ))}
        </div>

        {/* Rating + Downloads */}
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
          <div className="flex items-center gap-0.5 text-yellow-400">
            <Star className="w-3 h-3 fill-current" />
            <span className="text-gray-600">4.8</span>
          </div>
          <div className="flex items-center gap-0.5">
            <Download className="w-3 h-3" />
            <span>1.2k lượt tải</span>
          </div>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between">
          <p className="text-primary-500 font-bold text-base">
            {price ? formatPrice(price.amount) : "Liên hệ"}
          </p>
          {product.variants.length > 1 && (
            <span className="text-xs text-gray-400">{product.variants.length} gói</span>
          )}
        </div>
      </div>
    </Link>
  )
}
