import { router } from 'pelelajs'
import { handleError } from './errorHandler'
import type { Product } from './product'
import { productService } from './product-service'
export class Catalog {
  navBarVariant = 'primary'
  products: Product[] = []
  loading = true
  errorMessage = ''

  async initialize(): Promise<void> {
    try {
      this.products = await productService.allProducts()
    } catch (error) {
      handleError(error, this)
    } finally {
      this.loading = false
    }
  }

  get hasError(): boolean {
    return this.errorMessage !== ''
  }

  get isEmpty(): boolean {
    return !this.loading && !this.hasError && this.products.length === 0
  }

  viewProduct = ({ product }: { product: Product }): void => {
    router.navigateTo(`/products/${product.id}`)
  }
}
