import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { Modules } from "@medusajs/framework/utils"

// GET /store/products/digital - Lấy danh sách sản phẩm số (source code)
export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
  const productService = req.scope.resolve(Modules.PRODUCT)

  const [products, count] = await productService.listAndCountProducts(
    { type_id: ["digital"] },
    { skip: 0, take: 20, relations: ["variants", "categories", "tags"] }
  )

  res.json({ products, count })
}
