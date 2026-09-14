import type { Review } from '../../domain/review'

export class ReviewsSection {
  reviews: Review[] = []
  errorMessage = ''
  productRating: number = 0

  get totalReviews(): string {
    return `${this.reviews.length} reseñas`
  }
}
