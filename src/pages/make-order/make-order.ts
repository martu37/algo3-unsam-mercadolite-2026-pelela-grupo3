import { router } from 'pelelajs'
import type { Order } from '../../domain/order'
import { CATALOG_PATH, MY_ORDERS_PATH } from '../../paths'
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
    this.order = orderService.allOrders().find((each) => each.id === Number(id)) ?? null
  }

  get hasOrder(): boolean {
    return this.order !== null
  }

  confirmOrder(): void {
    router.navigateTo(MY_ORDERS_PATH)
  }

  cancel(): void {
    router.navigateTo(CATALOG_PATH)
  }
}
