import { router } from 'pelelajs'
import type { Product } from '../../domain/product'
import { CATALOG_PAGE } from '../../navigation/page-name'
import { PRODUCTS_PATH } from '../../navigation/paths'
import { handleError } from '../../services/error-handler'
import { productService } from '../../services/product-service'


export class Catalog {
  products: Product[] = []
  searchedProducts: Product[] = []
  loading = true
  errorMessage = ''
  private currentSearchTerm: string = ''
  pageName: string = ''

  screenCardType = 'card-catalog'

  showImage = true
  showCategory = true
  showTitle = true
  showPrice = true
  showRating = true
  showStock = true


  async initialize(): Promise<void> {
    this.pageName = CATALOG_PAGE
    this.loading = false
  }

  get searchTerm(): string {
    return this.currentSearchTerm
  }

  set searchTerm(term: string) {
    if (term === this.currentSearchTerm) return
    this.currentSearchTerm = term
    void this.search(term)
  }

  async search(term: string): Promise<void> {
    this.searchedProducts = []
    this.loading = term !== ''
    if (!this.loading) return
    try {
      const results = await productService.search(term)
      if (term === this.currentSearchTerm) {
        this.searchedProducts = results
      }
    } catch (error) {
      handleError(error, this)
    } finally {
      if (term === this.currentSearchTerm) {
        this.loading = false
      }
    }
  }

  get isSearching(): boolean {
    return this.searchTerm !== ''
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
}
