import { sdk, Product } from "@/lib/medusa"
import ProductCard from "@/components/product/ProductCard"
import ProductFilters from "@/components/product/ProductFilters"

type SearchParams = { category?: string; tag?: string; q?: string }

async function getProducts(params: SearchParams): Promise<Product[]> {
  try {
    const query: Record<string, unknown> = { limit: 24 }
    if (params.q) query.q = params.q
    if (params.tag) query["tags[]"] = params.tag
    const { products } = await sdk.store.product.list(query)
    return products as Product[]
  } catch {
    return []
  }
}

export default async function ProductsPage({ searchParams }: { searchParams: SearchParams }) {
  const products = await getProducts(searchParams)

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="flex gap-6">
        <aside className="w-64 shrink-0 hidden md:block">
          <ProductFilters />
        </aside>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-lg font-bold text-gray-800">
              {searchParams.q ? `Kết quả: "${searchParams.q}"` : "Tất cả Source Code"}
              <span className="text-gray-400 font-normal ml-2 text-sm">({products.length} sản phẩm)</span>
            </h1>
            <select className="text-sm border rounded px-2 py-1">
              <option>Mới nhất</option>
              <option>Phổ biến</option>
              <option>Giá thấp → cao</option>
              <option>Giá cao → thấp</option>
            </select>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
