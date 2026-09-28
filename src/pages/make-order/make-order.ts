import { router } from 'pelelajs'
import type { Order } from '../../domain/order'
import { CATALOG_PAGE, MY_ORDERS_PAGE } from '../../navigation/page-name'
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
    const { mode } = router.searchParameters()
    // un pedido ya hecho se ve desde Mis pedidos; uno nuevo se arma desde el catálogo
    this.pageName = mode === 'readonly' ? MY_ORDERS_PAGE : CATALOG_PAGE
    this.order = orderService.findOrder(id)
  }
}
