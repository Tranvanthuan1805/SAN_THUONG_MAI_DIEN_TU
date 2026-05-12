import Link from "next/link"
import { Code2, Mail, Phone, MapPin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300 mt-10">
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 text-white font-bold text-xl mb-3">
            <Code2 className="w-6 h-6" />
            <span>CodeMart</span>
          </div>
          <p className="text-sm leading-relaxed">Sàn thương mại điện tử chuyên mua bán source code, template và digital products chất lượng cao tại Việt Nam.</p>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-3">Danh mục</h3>
          <ul className="space-y-2 text-sm">
            {["Website Template", "Mobile App", "Backend API", "Game", "Plugin & Extension", "UI Component"].map((cat) => (
              <li key={cat}><Link href={`/products?category=${cat}`} className="hover:text-white transition-colors">{cat}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-3">Hỗ trợ</h3>
          <ul className="space-y-2 text-sm">
            {[
              ["Hướng dẫn mua hàng", "/help/buying"],
              ["Chính sách hoàn tiền", "/help/refund"],
              ["Điều khoản sử dụng", "/terms"],
              ["Chính sách bảo mật", "/privacy"],
              ["Bán hàng cùng CodeMart", "/sell"],
            ].map(([label, href]) => (
              <li key={label}><Link href={href} className="hover:text-white transition-colors">{label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-3">Liên hệ</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2"><Mail className="w-4 h-4" /><span>support@codemart.vn</span></li>
            <li className="flex items-center gap-2"><Phone className="w-4 h-4" /><span>0xxx xxx xxx</span></li>
            <li className="flex items-center gap-2"><MapPin className="w-4 h-4" /><span>Hà Nội, Việt Nam</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-700 text-center text-xs text-gray-500 py-4">
        © 2024 CodeMart. All rights reserved.
      </div>
    </footer>
  )
}
