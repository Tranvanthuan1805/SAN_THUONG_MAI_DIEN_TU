"use client"
import { useRouter, useSearchParams } from "next/navigation"

const TAGS = ["reactjs", "nextjs", "vue", "flutter", "laravel", "nodejs", "django", "spring", "game", "ai"]
const PRICE_RANGES = [
  { label: "Dưới 100.000₫", value: "0-100000" },
  { label: "100.000₫ - 300.000₫", value: "100000-300000" },
  { label: "300.000₫ - 500.000₫", value: "300000-500000" },
  { label: "Trên 500.000₫", value: "500000+" },
]

export default function ProductFilters() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const activeTag = searchParams.get("tag")

  const setTag = (tag: string) => {
    const params = new URLSearchParams(searchParams)
    if (params.get("tag") === tag) params.delete("tag")
    else params.set("tag", tag)
    router.push(`/products?${params.toString()}`)
  }

  return (
    <div className="bg-white p-4 rounded-sm">
      <h3 className="font-bold text-gray-800 mb-3">Bộ lọc</h3>

      <div className="mb-4">
        <p className="text-sm font-medium text-gray-600 mb-2">Công nghệ</p>
        <div className="flex flex-col gap-1.5">
          {TAGS.map((tag) => (
            <button
              key={tag}
              onClick={() => setTag(tag)}
              className={`text-left text-sm px-3 py-1.5 rounded-sm transition-colors ${
                activeTag === tag ? "bg-primary-50 text-primary-500 font-medium" : "hover:bg-gray-50 text-gray-600"
              }`}
            >
              #{tag}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-sm font-medium text-gray-600 mb-2">Khoảng giá</p>
        <div className="flex flex-col gap-1.5">
          {PRICE_RANGES.map((range) => (
            <button key={range.value} className="text-left text-sm px-3 py-1.5 rounded-sm hover:bg-gray-50 text-gray-600">
              {range.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
