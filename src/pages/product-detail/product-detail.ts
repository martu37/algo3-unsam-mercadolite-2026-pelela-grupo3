import { router } from 'pelelajs'
import { Order } from '../../domain/order'
import type { Product } from '../../domain/product'
import type { Review } from '../../domain/review'
import { MAKE_ORDER_PATH } from '../../paths'
import { handleError } from '../../services/errorHandler'
import { orderService } from '../../services/order-service'
import { productService } from '../../services/product-service'

export class ProductDetail {
  product: Product | null = null
  images: string[] = []
  loading = true
  errorMessage = ''
  orderAmount = 0
  pageName: string = ''

  async initialize(): Promise<void> {
    try {
      const { id } = router.urlParameters()
      this.product = await productService.dataProduct(Number(id))
      this.images = this.product.images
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
    orderService.add(order)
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
