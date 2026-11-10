import { router } from 'pelelajs'
import type { Order } from '../../domain/order'
import { CATALOG_PAGE, MY_ORDERS_PAGE } from '../../navigation/page-name'
import { handleError } from '../../services/error-handler'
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

  errorMessage = ''

  async initialize(): Promise<void> {
    const { id } = router.urlParameters()
    const { mode } = router.searchParameters()
    this.pageName = mode === 'readonly' ? MY_ORDERS_PAGE : CATALOG_PAGE
    try {
      this.order = await orderService.findOrder(id)
    } catch (error) {
      handleError(error, this)
    }
  }
}
