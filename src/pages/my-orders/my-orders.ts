import { router } from 'pelelajs'
import { Order } from '../../domain/order'
import { Product } from '../../domain/product'

export class MyOrders {
  navBarVariant = 'primary'

  orders: Order[] = [
    new Order(
      1042,
      new Product(1, 'Ice Cream', 'Almacén', 5.49, 4.2, 30, ['/images/productos/ice-cream.png']),
      42,
      '2026-06-30',
      'confirmed',
    ),
    new Order(
      1039,
      new Product(2, 'Juice', 'Bebidas', 3.99, 4.5, 50, ['/images/productos/juice.png']),
      25,
      '2026-06-27',
      'pending',
    ),
  ]

  get hasOrders(): boolean {
    return this.orders.length > 0
  }

  get isEmpty(): boolean {
    return !this.hasOrders
  }

  get ordersCount(): string {
    return `${this.orders.length} ${this.orders.length === 1 ? `pedido` : 'pedidos'}`
  }

  goToCatalog(): void {
    router.navigateTo('/catalog')
  }

  viewDetail = ({ order }: { order: Order }): void => {
    router.navigateTo(`/orders/${order.id}`)
  }

  cancelOrder = (vm: { orders: Order[]; order: Order }): void => {
    vm.orders = vm.orders.filter((each) => each !== vm.order)
  }
}
