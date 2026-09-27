import type { Order } from '../domain/order'

class OrderService {
  private orders: Order[] = []

  contador: number = 0

  add(order: Order): void {
    order.id = this.contador
    this.contador += 1
    this.orders = [...this.orders, order]
  }

  allOrders(): Order[] {
    return [...this.orders]
  }

  remove(order: Order): void {
    this.orders = this.orders.filter((each) => each.id !== order.id)
  }
}

export const orderService: OrderService = new OrderService()
