import { router } from 'pelelajs'
import type { Order } from '../domain/order'
import { MY_ORDERS_PATH } from '../paths'

class OrderService {
  private orders: Order[] = []

  contador: number = 0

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
    router.navigateTo(MY_ORDERS_PATH)
  }

  setId(order: Order): void {
    order.id = this.contador
    this.contador += 1
  }
}

export const orderService: OrderService = new OrderService()
