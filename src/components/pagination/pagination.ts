import { Product } from "../../domain/product"
import { Catalog } from "../../pages/catalog/catalog"
import { handleError } from "../../services/error-handler"
import { productService } from "../../services/product-service"

type PageContext = Pagination & {
  i: number
}

type PageItem = {
  numero: number
  activePage: Record<string, boolean>
}

export class Pagination {
  maxProducts = 8
  currentPage = 0
  totalPages = 0
  classMap = {
    paginationPageActive: true,
  }
  products: Product[] = []

  async initialize(): Promise<void> {
      const skip = this.currentPage * this.maxProducts
      const { products, total } = await productService.getPage(this.maxProducts, skip)
      this.products = products
      this.totalPages = Math.ceil(total / this.maxProducts)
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
