import { sdk, formatPrice, Product } from "@/lib/medusa"
import ProductCard from "@/components/product/ProductCard"
import HeroBanner from "@/components/layout/HeroBanner"
import CategoryBar from "@/components/layout/CategoryBar"
import { Code2, TrendingUp, ShieldCheck, Download } from "lucide-react"

async function getProducts(): Promise<Product[]> {
  try {
    const { products } = await sdk.store.product.list({ limit: 12 })
    return products as Product[]
  } catch {
    return []
  }
}

export default async function HomePage() {
  const products = await getProducts()

  return (
    <div className="bg-gray-100 min-h-screen">
      <HeroBanner />
      <CategoryBar />

      {/* Features */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { icon: Code2, label: "1,000+ Source Code", sub: "Đa dạng ngôn ngữ & framework" },
            { icon: ShieldCheck, label: "Đảm bảo chất lượng", sub: "Review trước khi đăng bán" },
            { icon: Download, label: "Tải ngay sau thanh toán", sub: "Không chờ đợi" },
            { icon: TrendingUp, label: "Cập nhật liên tục", sub: "Seller hỗ trợ trọn đời" },
          ].map(({ icon: Icon, label, sub }) => (
            <div key={label} className="bg-white p-4 rounded-sm flex items-center gap-3">
              <div className="bg-primary-50 p-2 rounded-full">
                <Icon className="w-5 h-5 text-primary-500" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-800">{label}</p>
                <p className="text-xs text-gray-500">{sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Product Grid */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-800">Source Code Nổi Bật</h2>
          <a href="/products" className="text-primary-500 text-sm hover:underline">Xem tất cả →</a>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  )
}
