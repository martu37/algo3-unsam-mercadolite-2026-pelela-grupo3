import { router } from 'pelelajs'
import type { Order } from '../domain/order'
import { MY_ORDERS_PATH } from '../navigation/paths'

class OrderService {
  private orders: Order[] = []
  private draftOrders: Order[] = []

  createDraft(order: Order): void {
    order.id = crypto.randomUUID()
    this.draftOrders = [...this.draftOrders, order]
  }

  findOrder(id: string): Order | null {
    return (
      this.draftOrders.find((each) => each.id === id) ??
      this.orders.find((each) => each.id === id) ??
      null
    )
  }

  confirm(order: Order): void {
    this.draftOrders = this.draftOrders.filter((each) => each.id !== order.id)
    this.orders = [...this.orders, order]
  }

  add(order: Order): void {
    this.orders = [...this.orders, order]
  }

  allOrders(): Order[] {
    return [...this.orders]
  }

  cancel(order: Order): void {
    const baseOrder = this.orders.find((each) => each.id === order.id)
    if (baseOrder) {
      baseOrder.status = 'canceled'
    }
    this.orders = [...this.orders]
    router.navigateTo(MY_ORDERS_PATH)
  }

  clear(): void {
    this.orders = []
  }
}

export const orderService: OrderService = new OrderService()
