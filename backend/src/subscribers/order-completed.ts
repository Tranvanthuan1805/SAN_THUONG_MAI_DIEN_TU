import { IEventBusModuleService } from "@medusajs/framework/types"
import { Modules } from "@medusajs/framework/utils"
import type { SubscriberArgs, SubscriberConfig } from "@medusajs/medusa"

// Gửi email với link tải file khi đơn hàng hoàn thành
export default async function orderCompletedHandler({ event, container }: SubscriberArgs<{ id: string }>) {
  const orderService = container.resolve(Modules.ORDER)
  const notificationService = container.resolve(Modules.NOTIFICATION)

  const order = await orderService.retrieveOrder(event.data.id, {
    relations: ["items", "customer"],
  })

  await notificationService.createNotifications({
    to: order.email,
    channel: "email",
    template: "order-completed-digital",
    data: {
      order_id: order.id,
      customer_name: order.customer?.first_name,
      download_url: `${process.env.STORE_CORS}/download/${order.id}`,
    },
  })
}

export const config: SubscriberConfig = {
  event: "order.completed",
}
