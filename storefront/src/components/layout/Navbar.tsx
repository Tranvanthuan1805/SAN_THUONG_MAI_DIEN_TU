"use client"
import Link from "next/link"
import { Search, ShoppingCart, User, Code2, Menu, X } from "lucide-react"
import { useCartStore } from "@/lib/cart-store"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function Navbar() {
  const { itemCount } = useCartStore()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const router = useRouter()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) router.push(`/products?q=${encodeURIComponent(searchQuery)}`)
  }

  return (
    <header className="bg-primary-500 sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 text-white font-bold text-xl shrink-0">
            <Code2 className="w-7 h-7" />
            <span>CodeMart</span>
          </Link>

          {/* Search */}
          <form onSubmit={handleSearch} className="flex-1 flex">
            <input
              type="text"
              placeholder="Tìm kiếm source code, template, plugin..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 text-sm rounded-l-sm outline-none text-gray-800"
            />
            <button type="submit" className="bg-primary-700 hover:bg-primary-600 text-white px-4 py-2 rounded-r-sm transition-colors">
              <Search className="w-5 h-5" />
            </button>
          </form>

          {/* Actions */}
          <div className="flex items-center gap-4 text-white shrink-0">
            <Link href="/account" className="flex flex-col items-center text-xs hover:text-primary-100 transition-colors">
              <User className="w-5 h-5" />
              <span className="hidden sm:block">Tài khoản</span>
            </Link>
            <Link href="/cart" className="flex flex-col items-center text-xs hover:text-primary-100 transition-colors relative">
              <ShoppingCart className="w-5 h-5" />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-yellow-400 text-gray-900 text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {itemCount}
                </span>
              )}
              <span className="hidden sm:block">Giỏ hàng</span>
            </Link>
          </div>
        </div>

        {/* Category Nav */}
        <nav className="hidden md:flex gap-6 mt-2 text-sm text-white/90">
          {["ReactJS", "NextJS", "Vue", "Flutter", "Laravel", "NodeJS", "Django", "Game"].map((cat) => (
            <Link key={cat} href={`/products?tag=${cat.toLowerCase()}`} className="hover:text-white hover:underline transition-colors">
              {cat}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
