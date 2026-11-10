import { router } from 'pelelajs'
import type { Order } from '../../domain/order'
import { MY_ORDERS_PAGE } from '../../navigation/page-name'
import { CATALOG_PATH } from '../../navigation/paths'
import { handleError } from '../../services/error-handler'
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

  orders: Order[] = []
  loading = true
  errorMessage = ''

  async initialize(): Promise<void> {
    this.pageName = MY_ORDERS_PAGE
    try {
      this.orders = await orderService.allOrders()
    } catch (error) {
      handleError(error, this)
    } finally {
      this.loading = false
    }
  }

  get hasOrders(): boolean {
    return this.orders.length > 0
  }

  get isEmpty(): boolean {
    return !this.loading && !this.hasOrders
  }

  get ordersCount(): string {
    const count = this.searchedOrders.length
    return `${count} ${count === 1 ? `pedido` : 'pedidos'}`
  }

  goToCatalog(): void {
    router.navigateTo(CATALOG_PATH)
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
