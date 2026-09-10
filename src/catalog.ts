import { router } from 'pelelajs'
import { handleError } from './errorHandler'
import type { Product } from './product'
import { productService } from './product-service'

export class Catalog {
  showLogo: boolean = true
  showSearchBar: boolean = true
  products: Product[] = []
  loading = true
  errorMessage = ''

  async initialize(): Promise<void> {
    try {
      this.products = await productService.allProducts()
    } catch (error) {
      handleError(error)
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

  viewProduct({ product }: { product: Product }) {
    router.navigateTo(`/products/${product.title}`)
  }
}
