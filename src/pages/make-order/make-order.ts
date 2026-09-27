import { router } from 'pelelajs'
import type { Order } from '../../domain/order'
import { orderService } from '../../services/order-service'

export class MakeOrder {
  pageName: string = ''

  order: Order | null = null

  screenCardType = 'card-make-order'

  showImage = true
  showTitle = true
  showQuantity = true
  showTotalLabel = true
  showTotal = true

  initialize(): void {
    const { id } = router.urlParameters()
    this.order = orderService.allOrders().find((each) => each.id === id) ?? null
  }
}
