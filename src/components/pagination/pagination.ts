import type { Product } from '../../domain/product'
import { productService } from '../../services/product-service'

type PageContext = Pagination & {
  i: number
}

type PageItem = {
  numero: number
  activePage: Record<string, boolean>
}

export class Pagination {
  maxProducts = 8
  pagesPerBlock = 5
  currentPage = 0
  totalPages = 0
  products: Product[] = []

  async initialize(): Promise<void> {
    const skip = this.currentPage * this.maxProducts
    const { products, total } = await productService.getPage(this.maxProducts, skip)
    this.products = products
    this.totalPages = Math.ceil(total / this.maxProducts)
  }

  get firstPageOfBlock(): number {
    return Math.floor(this.currentPage / this.pagesPerBlock) * this.pagesPerBlock
  }

  get pages(): PageItem[] {
    const length = Math.min(this.pagesPerBlock, this.totalPages - this.firstPageOfBlock)
    return Array.from({ length }, (_, offset) => {
      const index = this.firstPageOfBlock + offset
      return {
        numero: index + 1,
        activePage: { paginationPageActive: this.currentPage === index },
      }
    })
  }

  get hasMorePages(): boolean {
    return this.firstPageOfBlock + this.pagesPerBlock < this.totalPages
  }

  goToPage = async (vm: PageContext): Promise<void> => {
    const page = vm.firstPageOfBlock + vm.i
    if (page === vm.currentPage) return
    vm.currentPage = page
    await vm.initialize()
  }
  async nextPage(): Promise<void> {
    if (this.currentPage < this.totalPages - 1) {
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
    return { disabled: this.currentPage === this.totalPages - 1 }
  }
}
