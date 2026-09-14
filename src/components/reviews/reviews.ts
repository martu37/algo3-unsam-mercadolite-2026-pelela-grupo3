import { router } from 'pelelajs'
import type { Review } from '../../domain/review'
import { handleError } from '../../services/errorHandler'
import { productService } from '../../services/product-service'

export class Reviews {
  reviews: Review[] = []
  errorMessage = ''

  async initialize(): Promise<void> {
    try {
      const { id } = router.urlParameters()
      this.reviews = await productService.reviewsProduct(Number(id))
    } catch (error) {
      handleError(error, this)
    }
  }
}
