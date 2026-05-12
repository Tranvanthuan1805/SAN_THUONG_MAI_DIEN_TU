import Link from "next/link"
import { Code2, ArrowRight } from "lucide-react"

export default function HeroBanner() {
  return (
    <div className="bg-gradient-to-r from-primary-600 to-primary-500 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12 flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
            Mua bán Source Code<br />
            <span className="text-yellow-300">Chất lượng cao</span> tại Việt Nam
          </h1>
          <p className="text-white/90 mb-6 text-lg">
            Hàng nghìn source code, template và digital product từ các developer hàng đầu.
            Tải ngay sau thanh toán.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/products" className="bg-white text-primary-500 font-semibold px-6 py-3 rounded-sm hover:bg-primary-50 transition-colors flex items-center gap-2">
              Khám phá ngay <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/sell" className="border-2 border-white text-white font-semibold px-6 py-3 rounded-sm hover:bg-white/10 transition-colors">
              Bán source code
            </Link>
          </div>
        </div>
        <div className="flex-1 flex justify-center">
          <div className="bg-white/10 backdrop-blur rounded-lg p-6 border border-white/20 w-full max-w-sm">
            <Code2 className="w-16 h-16 mx-auto mb-4 text-yellow-300" />
            <div className="space-y-2 text-sm">
              {["1,000+ Source Code", "500+ Sellers uy tín", "10,000+ Khách hàng", "Hỗ trợ 24/7"].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-yellow-300 rounded-full" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
