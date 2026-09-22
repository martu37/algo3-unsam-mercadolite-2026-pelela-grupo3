import { router } from 'pelelajs'
import type { Product } from '../../domain/product'
import { handleError } from '../../services/errorHandler'
import { productService } from '../../services/product-service'

type Page = {
  p: number
}

type PageContext = {
  p: Page
  i: number
}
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

  maxProducts = 8
  currentPage = 0
  pages = [1, 2, 3]
  classMap = {
    paginationPageActive: true,
  }

  async initialize(): Promise<void> {
    await this.loadCurrentPage()
  }

  async loadCurrentPage(): Promise<void> {
    this.loading = true
    try {
      const skip = this.currentPage * this.maxProducts
      this.products = await productService.allProducts(this.maxProducts, skip)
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

  goToPage = async ({ i }: PageContext): Promise<void> => {
    if (i === this.currentPage) return
    this.currentPage = i
    await this.loadCurrentPage()
  }

  async nextPage(): Promise<void> {
    if (this.currentPage < this.pages.length - 1) {
      this.currentPage++
      await this.loadCurrentPage()
    }
  }

  async previousPage(): Promise<void> {
    if (this.currentPage > 0) {
      this.currentPage--
      await this.loadCurrentPage()
    }
  }

  get isFirstPage(): { disabled: boolean } {
    return { disabled: this.currentPage === 0 }
  }

  get isLastPage(): { disabled: boolean } {
    return { disabled: this.currentPage === this.pages.length - 1 }
  }
}
