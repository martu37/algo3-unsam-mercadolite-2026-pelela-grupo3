import { router } from 'pelelajs'
import type { Product } from '../../domain/product'
import { handleError } from '../../services/errorHandler'
import { orderService } from '../../services/order-service'
import { productService } from '../../services/product-service'

type PageContext = Catalog & {
  i: number
}

type PageItem = {
  numero: number
  activePage: Record<string, boolean>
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
  totalPages = 0
  maxProducts = 8
  currentPage = 0
  classMap = {
    paginationPageActive: true,
  }

  async initialize(): Promise<void> {
    try {
      const total = await productService.totalProductsCount()
      this.totalPages = Math.ceil(total / this.maxProducts)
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

  get pages(): PageItem[] {
    return Array.from({ length: this.totalPages }, (_, index) => ({
      numero: index + 1,
      activePage: { paginationPageActive: this.currentPage === index },
    }))
  }

  goToPage = async (vm: PageContext): Promise<void> => {
    if (vm.i === vm.currentPage) return
    vm.currentPage = vm.i
    await vm.initialize()
  }
  async nextPage(): Promise<void> {
    if (this.currentPage < this.pages.length - 1) {
      this.currentPage++
      await this.initialize()
    }
  }

  async previousPage(): Promise<void> {
    if (this.currentPage > 0) {
      this.currentPage--
      await this.initialize()
    }
  }

  get isFirstPage(): { disabled: boolean } {
    return { disabled: this.currentPage === 0 }
  }

  get isLastPage(): { disabled: boolean } {
    return { disabled: this.currentPage === this.pages.length - 1 }
  }
}
