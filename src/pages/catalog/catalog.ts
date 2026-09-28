import { router } from 'pelelajs'
import type { Product } from '../../domain/product'
import { CATALOG_PAGE } from '../../navigation/page-name'
import { PRODUCTS_PATH } from '../../navigation/paths'
import { handleError } from '../../services/error-handler'
import { productService } from '../../services/product-service'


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


  async initialize(): Promise<void> {
    this.pageName = CATALOG_PAGE
    try {
      if (this.allProducts.length === 0) {
        this.allProducts = await productService.getAll()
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
}
