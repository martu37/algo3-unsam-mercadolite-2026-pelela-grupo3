import { router } from 'pelelajs'
import type { Order } from '../../domain/order'
import type { Product } from '../../domain/product'
import { MAKE_ORDER_PATH, MY_ORDERS_PATH } from '../../navigation/paths'
import { handleError } from '../../services/error-handler'
import { orderService } from '../../services/order-service'

export class Card {
  product: Product | null = null
  order: Order | null = null

  screen = 'card-catalog'

  showImage = false
  showCategory = false
  showTitle = false
  showPrice = false
  showRating = false
  showStock = false
  showId = false
  showStatus = false
  showDate = false
  showQuantity = false
  showTotalLabel = false
  showTotal = false
  showActions = false

  errorMessage = ''

  get screenClass(): string {
    return `card ${this.screen}`
  }

  get showCancel(): boolean {
    return this.showActions && (this.order?.isPending ?? false)
  }

  async cancelOrder(): Promise<void> {
    if (!this.order) return
    try {
      await orderService.cancel(this.order)
      router.navigateTo(MY_ORDERS_PATH)
    } catch (error) {
      handleError(error, this)
    }
  }

  viewDetail(): void {
    if (!this.order) return
    router.navigateTo(`${MAKE_ORDER_PATH}/${this.order.id}?mode=readonly`)
  }
}
