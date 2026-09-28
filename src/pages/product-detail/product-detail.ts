import { router } from 'pelelajs'
import { Order } from '../../domain/order'
import type { Product } from '../../domain/product'
import type { Review } from '../../domain/review'
import { CATALOG_PAGE } from '../../navigation/page-name'
import { MAKE_ORDER_PATH } from '../../navigation/paths'
import { handleError } from '../../services/errorHandler'
import { orderService } from '../../services/order-service'
import { productService } from '../../services/product-service'

type ImageItem = {
  src: string
  activeClass: Record<string, boolean>
}

type ImageContext = ProductDetail & {
  i: number
}
export class ProductDetail {
  product: Product | null = null
  images: string[] = []
  loading = true
  errorMessage = ''
  orderAmount = 0
  pageName: string = ''
  selectedImageIndex = 0
  selectedImage = ''

  async initialize(): Promise<void> {
    this.pageName = CATALOG_PAGE
    try {
      const { id } = router.urlParameters()
      this.product = await productService.dataProduct(Number(id))
      this.images = this.product.images
      this.selectedImageIndex = 0
      this.selectedImage = this.product.mainImage
      this.orderAmount = this.product.minimumOrderQuantity || 0
    } catch (error) {
      handleError(error, this)
    } finally {
      this.loading = false
    }
  }

  get hasError(): boolean {
    return this.errorMessage !== ''
  }

  get hasProduct(): boolean {
    return !this.loading && !this.hasError && this.product !== null
  }

  get carrouselImages(): ImageItem[] {
    return this.images.map((src, index) => ({
      src,
      activeClass: { 'carrousel-item--active': this.selectedImageIndex === index },
    }))
  }

  selectImage = (vm: ImageContext): void => {
    vm.selectedImageIndex = vm.i
    vm.selectedImage = vm.images[vm.i]
  }

  makeOrder(): void {
    if (!this.product) return
    const order: Order = new Order(
      this.product,
      this.orderAmount,
      new Date().toISOString(),
      'pending',
    )
    orderService.createDraft(order)
    router.navigateTo(`${MAKE_ORDER_PATH}/${order.id}`)
  }

  get reviews(): Review[] {
    return this.product?.reviews ?? []
  }

  minusOrder(): void {
    if (this.orderAmount > (this.product?.minimumOrderQuantity || 0)) this.orderAmount--
  }

  addOrder(): void {
    if ((this.product?.stock || 0) > this.orderAmount) this.orderAmount++
  }

  get hasManyImages(): boolean {
    return this.images.length > 1
  }
}
