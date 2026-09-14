import { router } from 'pelelajs'
import type { Order } from '../../domain/order'

export class MakeOrder {
  showBack: boolean = true
  showSearchBar: boolean = true

  order: Order | null = null

  screenCardType = 'card-make-order'

  showImage = true
  showTitle = true
  showQuantity = true
  showTotalLabel = true
  showTotal = true

  confirmOrder(): void {
    router.navigateTo('/my-orders')
  }

  cancel(): void {
    router.navigateTo('/catalog')
  }
}
