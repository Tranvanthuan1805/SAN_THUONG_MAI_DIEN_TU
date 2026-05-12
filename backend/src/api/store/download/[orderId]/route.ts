import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { Modules } from "@medusajs/framework/utils"

// GET /store/download/:orderId - Tải file sau khi thanh toán thành công
export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
  const { orderId } = req.params
  const orderService = req.scope.resolve(Modules.ORDER)

  const order = await orderService.retrieveOrder(orderId, {
    relations: ["items", "items.variant", "items.variant.product"],
  })

  if (!order || order.status !== "completed") {
    return res.status(403).json({ message: "Đơn hàng chưa được thanh toán" })
  }

  // Trả về danh sách link tải cho từng item
  const downloadLinks = order.items.map((item) => ({
    product_title: item.title,
    download_url: `/uploads/${item.variant_id}/source.zip`,
  }))

  res.json({ downloads: downloadLinks })
}
