import { router } from 'pelelajs'
import type { Product } from '../../domain/product'
import { handleError } from '../../services/errorHandler'
import { productService } from '../../services/product-service'
export class Catalog {
  showLogo: boolean = true
  showSearchBar: boolean = true
  products: Product[] = []
  loading = true
  errorMessage = ''

  screenCardType = 'card-catalog'

  showImage = true
  showCategory = true
  showTitle = true
  showPrice = true
  showRating = true
  showStock = true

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

  async page2(): Promise<void> {
    try {
      this.products = await productService.allProducts(8, 8)
    } catch (error) {
      handleError(error, this)
    } finally {
      this.loading = false
    }
  }
}
