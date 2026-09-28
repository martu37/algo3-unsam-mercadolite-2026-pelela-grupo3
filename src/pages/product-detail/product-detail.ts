import { router } from 'pelelajs'
import { Order } from '../../domain/order'
import type { Product } from '../../domain/product'
import type { Review } from '../../domain/review'
import { CATALOG_PAGE } from '../../navigation/page-name'
import { MAKE_ORDER_PATH } from '../../navigation/paths'
import { handleError } from '../../services/error-handler'
import { orderService } from '../../services/order-service'
import { productService } from '../../services/product-service'
import { userService } from '../../services/user-service'

export class ProductDetail {
  product: Product | null = null
  loading = true
  errorMessage = ''
  orderAmount = 0
  pageName: string = ''

  async initialize(): Promise<void> {
    this.pageName = CATALOG_PAGE
    try {
      const { id } = router.urlParameters()
      this.product = await productService.getById(Number(id))
      this.orderAmount = this.product.minimumOrderQuantity || 0
    } catch (error) {
      handleError(error, this)
    } finally {
      this.loading = false
    }
  }

  get hasError(): boolean {
    return this.errorMessage !== ''
  }

  get hasProduct(): boolean {
    return !this.loading && !this.hasError && this.product !== null
  }

  makeOrder(): void {
    if (!this.product) return
    const order: Order = new Order(
      this.product,
      this.orderAmount,
      new Date().toISOString(),
      'pending',
    )
    order.deliveryData.userName = userService.userName
    orderService.createDraft(order)
    router.navigateTo(`${MAKE_ORDER_PATH}/${order.id}`)
  }

  get reviews(): Review[] {
    return this.product?.reviews ?? []
  }

  minusOrder(): void {
    if (this.orderAmount > (this.product?.minimumOrderQuantity || 0)) this.orderAmount--
  }

  addOrder(): void {
    if ((this.product?.stock || 0) > this.orderAmount) this.orderAmount++
  }
}
