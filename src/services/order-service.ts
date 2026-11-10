import { Order, type OrderJSON } from '../domain/order'
import { BACKEND_URL, getJSON, patchJSON, postJSON } from './http-client'
import { userService } from './user-service'

const ORDERS_URL: string = `${BACKEND_URL}/pedidos`

class OrderService {
  private draftOrders: Order[] = []

  createDraft(order: Order): void {
    order.id = crypto.randomUUID()
    this.draftOrders = [...this.draftOrders, order]
  }

  async findOrder(id: string): Promise<Order> {
    const draft = this.draftOrders.find((each) => each.id === id)
    if (draft) return draft
    const json = await getJSON<OrderJSON>(`${ORDERS_URL}/${id}`)
    return Order.fromJSON(json)
  }

  async confirm(order: Order): Promise<Order> {
    const json = await postJSON<OrderJSON>(ORDERS_URL, order.toJSON(userService.userName))
    this.draftOrders = this.draftOrders.filter((each) => each.id !== order.id)
    return Order.fromJSON(json)
  }

  async allOrders(): Promise<Order[]> {
    const userName = encodeURIComponent(userService.userName)
    const json = await getJSON<OrderJSON[]>(`${BACKEND_URL}/usuarios/${userName}/pedidos`)
    return json.map(Order.fromJSON)
  }

  async cancel(order: Order): Promise<void> {
    await patchJSON<void>(`${ORDERS_URL}/${order.id}/cancelacion`)
  }
}

export const orderService: OrderService = new OrderService()
