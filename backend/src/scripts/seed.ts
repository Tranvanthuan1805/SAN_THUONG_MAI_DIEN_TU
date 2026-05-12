import { ExecArgs } from "@medusajs/framework/types"
import { Modules, ProductStatus } from "@medusajs/framework/utils"

export default async function seed({ container }: ExecArgs) {
  const productService = container.resolve(Modules.PRODUCT)
  const regionService = container.resolve(Modules.REGION)

  console.log("Seeding marketplace data...")

  // Tạo region VN
  await regionService.createRegions({
    name: "Vietnam",
    currency_code: "vnd",
    countries: ["vn"],
  })

  // Tạo sản phẩm mẫu
  const sampleProducts = [
    {
      title: "E-commerce Website - ReactJS + Node.js",
      description: "Source code website bán hàng hoàn chỉnh với ReactJS, Node.js, MongoDB. Bao gồm: trang chủ, giỏ hàng, thanh toán, admin dashboard.",
      handle: "ecommerce-reactjs-nodejs",
      status: ProductStatus.PUBLISHED,
      tags: [{ value: "reactjs" }, { value: "nodejs" }, { value: "mongodb" }, { value: "ecommerce" }],
      variants: [
        {
          title: "License cơ bản",
          prices: [{ currency_code: "vnd", amount: 299000 }],
          inventory_quantity: 9999,
          manage_inventory: false,
        },
        {
          title: "License thương mại",
          prices: [{ currency_code: "vnd", amount: 799000 }],
          inventory_quantity: 9999,
          manage_inventory: false,
        },
      ],
    },
    {
      title: "Blog Platform - Next.js 14 + Supabase",
      description: "Nền tảng blog hiện đại với Next.js 14 App Router, Supabase, Tailwind CSS. SEO tối ưu, dark mode, markdown editor.",
      handle: "blog-nextjs-supabase",
      status: ProductStatus.PUBLISHED,
      tags: [{ value: "nextjs" }, { value: "supabase" }, { value: "blog" }, { value: "tailwind" }],
      variants: [
        {
          title: "Personal License",
          prices: [{ currency_code: "vnd", amount: 199000 }],
          inventory_quantity: 9999,
          manage_inventory: false,
        },
      ],
    },
    {
      title: "Mobile App - Flutter + Firebase",
      description: "App di động đa nền tảng với Flutter, Firebase. Tính năng: auth, push notification, real-time database, in-app purchase.",
      handle: "mobile-flutter-firebase",
      status: ProductStatus.PUBLISHED,
      tags: [{ value: "flutter" }, { value: "firebase" }, { value: "mobile" }, { value: "dart" }],
      variants: [
        {
          title: "Starter",
          prices: [{ currency_code: "vnd", amount: 499000 }],
          inventory_quantity: 9999,
          manage_inventory: false,
        },
        {
          title: "Full Package",
          prices: [{ currency_code: "vnd", amount: 999000 }],
          inventory_quantity: 9999,
          manage_inventory: false,
        },
      ],
    },
  ]

  for (const product of sampleProducts) {
    await productService.createProducts(product)
    console.log(`Created: ${product.title}`)
  }

  console.log("Seed completed!")
}
