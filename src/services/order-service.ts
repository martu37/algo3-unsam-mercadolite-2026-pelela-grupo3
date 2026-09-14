import type { Order } from '../domain/order'

class OrderService {
  private orders: Order[] = []

  add(order: Order): void {
    this.orders.push(order)
  }
  allOrders(): Order[] {
    return [...this.orders]
  }

  remove(order: Order): void {
    this.orders = this.orders.filter((each) => each !== order)
  }
}

export const orderService: OrderService = new OrderService()
