import { Order } from '../domain/order'

class OrderService {
  private orders: Order[] = []

  contador: number = 0

  add(order: Order): Order {
    const newOrder = new Order(order.product, order.quantity, order.date, order.status)
    newOrder.id = this.contador
    this.contador += 1
    this.orders = [...this.orders, newOrder]
    return newOrder
  }

  allOrders(): Order[] {
    return [...this.orders]
  }

  remove(order: Order): void {
    this.orders = this.orders.filter((each) => each !== order)
  }
}

export const orderService: OrderService = new OrderService()
