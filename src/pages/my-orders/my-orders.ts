import { router } from 'pelelajs'
import type { Order } from '../../domain/order'
import { orderService } from '../../services/order-service'

export class MyOrders {
  searchTerm: string = ''

  screenCardType = 'card-my-orders'

  showImage = true
  showId = true
  showTitle = true
  showDate = true
  showStatus = true
  showTotal = true
  showActions = true

  orders: Order[] = orderService.allOrders()

  get hasOrders(): boolean {
    return this.orders.length > 0
  }

  get isEmpty(): boolean {
    return !this.hasOrders
  }

  get ordersCount(): string {
    const count = this.searchedOrders.length
    return `${count} ${count === 1 ? `pedido` : 'pedidos'}`
  }

  goToCatalog(): void {
    router.navigateTo('/catalog')
  }

  viewDetail = ({ order }: { order: Order }): void => {
    router.navigateTo(`/orders/${order.id}`)
  }

  cancelOrder = (vm: { orders: Order[]; order: Order }): void => {
    orderService.remove(vm.order)
    vm.orders = orderService.allOrders()
  }

  get searchedOrders(): Order[] {
    const searchTermLower = this.searchTerm.toLowerCase()
    return this.orders.filter((order) =>
      order.product.title.toLowerCase().includes(searchTermLower),
    )
  }

  get noMatchesFound(): boolean {
    return this.hasOrders && this.searchedOrders.length === 0
  }
}
