import { router } from 'pelelajs'
import type { Order } from '../../domain/order'
import { MY_ORDERS_PAGE } from '../../navigation/page-name'
import { CATALOG_PATH, MAKE_ORDER_PATH } from '../../navigation/paths'
import { orderService } from '../../services/order-service'

export class MyOrders {
  searchTerm: string = ''
  pageName: string = ''

  screenCardType = 'card-my-orders'

  showImage = true
  showId = true
  showTitle = true
  showDate = true
  showStatus = true
  showTotal = true
  showActions = true

  orders: Order[] = orderService.allOrders()

  initialize(): void {
    this.pageName = MY_ORDERS_PAGE
  }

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
    router.navigateTo(CATALOG_PATH)
  }

  viewDetail = ({ order }: { order: Order }): void => {
    router.navigateTo(`${MAKE_ORDER_PATH}/${order.id}`)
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
