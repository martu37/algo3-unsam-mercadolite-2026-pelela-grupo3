import { router } from 'pelelajs'
import { Product } from './model/product'
import { productService } from './services/product-service'

const DEFAULT_PRODUCT_ID = '1'

export class ProductImage {
  url = ''
  selected = false

  constructor(url: string, selected: boolean = false) {
    this.url = url
    this.selected = selected
  }

  get cssClass(): string {
    return this.selected ? 'carrousel-item--active' : ''
  }
}

export class ProductDetail {
  product = new Product()
  images: ProductImage[] = []
  quantity = 1
  loading = true
  errorMessage = ''

  async initialize(): Promise<void> {
    const { id } = router.urlParameters()
    try {
      this.product = await productService.findById(id ?? DEFAULT_PRODUCT_ID)
      this.images = this.product.images.map((url, index) => new ProductImage(url, index === 0))
      this.quantity = this.product.minimumOrderQuantity
    } catch (error) {
      this.errorMessage = (error as Error).message
    } finally {
      this.loading = false
    }
  }

  get loaded(): boolean {
    return !this.loading && !this.hasError
  }

  get hasError(): boolean {
    return this.errorMessage !== ''
  }

  get selectedImage(): string {
    return this.images.find((image) => image.selected)?.url ?? ''
  }

  get stockCssClass(): string {
    return this.product.inStock ? '' : 'out-of-stock'
  }

  get stockStatus(): string {
    return this.product.inStock ? 'En stock' : 'Sin stock'
  }

  get canDecrease(): boolean {
    return this.quantity > this.product.minimumOrderQuantity
  }

  get canOrder(): boolean {
    return this.product.inStock && this.quantity <= this.product.stock
  }

  selectImage(viewModel: { image: ProductImage }): void {
    this.images.forEach((image) => {
      image.selected = image.url === viewModel.image.url
    })
  }

  increaseQuantity(): void {
    this.quantity++
  }

  decreaseQuantity(): void {
    if (this.canDecrease) {
      this.quantity--
    }
  }
}
