import type { Metadata } from "next"
import "./globals.css"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"

export const metadata: Metadata = {
  title: "CodeMart - Sàn Bán Source Code",
  description: "Mua bán source code chất lượng cao - ReactJS, NextJS, Flutter, Laravel và nhiều hơn nữa",
  keywords: "source code, mua bán code, template, plugin, website, app",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
