import { router } from 'pelelajs'
import type { Product } from '../../domain/product'
import { CATALOG_PAGE } from '../../navigation/page-name'
import { PRODUCTS_PATH } from '../../navigation/paths'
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
  products: Product[] = []
  allProducts: Product[] = []
  loading = true
  errorMessage = ''
  searchTerm: string = ''
  pageName: string = ''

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
    this.pageName = CATALOG_PAGE
    try {
      const total = await productService.totalProductsCount()
      this.totalPages = Math.ceil(total / this.maxProducts)
      const skip = this.currentPage * this.maxProducts
      this.products = await productService.allProducts(this.maxProducts, skip)
      if (this.allProducts.length === 0) {
        this.allProducts = await productService.allProducts(0)
      }
    } catch (error) {
      handleError(error, this)
    } finally {
      this.loading = false
    }
  }

  get isSearching(): boolean {
    return this.searchTerm !== ''
  }

  get searchedProducts(): Product[] {
    const searchTermLower = this.searchTerm.toLowerCase()
    return this.allProducts.filter((product) =>
      product.title.toLowerCase().includes(searchTermLower),
    )
  }

  get displayedProducts(): Product[] {
    return this.isSearching ? this.searchedProducts : this.products
  }

  get showPagination(): boolean {
    return !this.isSearching
  }

  get hasError(): boolean {
    return this.errorMessage !== ''
  }

  get isEmpty(): boolean {
    return !this.loading && !this.hasError && this.displayedProducts.length === 0
  }

  viewProduct = ({ product }: { product: Product }): void => {
    router.navigateTo(`${PRODUCTS_PATH}/${product.id}`)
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
