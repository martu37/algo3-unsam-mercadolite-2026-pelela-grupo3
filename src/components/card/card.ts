import { router } from 'pelelajs'
import type { Order } from '../../domain/order'
import type { Product } from '../../domain/product'
import { MAKE_ORDER_PATH } from '../../navigation/paths'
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

  get screenClass(): string {
    return `card ${this.screen}`
  }

  get showCancel(): boolean {
    return this.showActions && !this.order?.isCanceled
  }

  cancelOrder(): void {
    if (this.order) {
      orderService.cancel(this.order)
    }
  }

  viewDetail(): void {
    if (!this.order) return
    router.navigateTo(`${MAKE_ORDER_PATH}/${this.order.id}?mode=readonly`)
  }
}
