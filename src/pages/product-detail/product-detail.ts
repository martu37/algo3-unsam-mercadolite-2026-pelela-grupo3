import { router } from 'pelelajs'
import type { Product } from '../../domain/product'
import type { Review } from '../../domain/review'
import { handleError } from '../../services/errorHandler'
import { productService } from '../../services/product-service'

export class ProductDetail {
  showBack: boolean = true
  product: Product | null = null
  images: string[] = []
  loading = true
  errorMessage = ''
  orderAmount = 0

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
    router.navigateTo('/make-order')
  }

  get reviews(): Review[] {
    return this.product?.reviews ?? []
  }

  minusOrder(): void {
    if (this.orderAmount > (this.product?.minimumOrderQuantity || 0)) this.orderAmount--
  }

  addOrder(): void {
    this.orderAmount++
  }
}
