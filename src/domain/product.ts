import type { Review } from './review'

export class Product {
  constructor(
    public id: number,
    public title: string,
    public category: string,
    public price: number,
    public rating: number,
    public stock: number,
    public images: string[] = [],
    public minimumOrderQuantity?: number,
    public description?: string,
    public discountPercentage?: number,
    public sku?: string,
    public shippingInformation?: string,
    public availabilityStatus?: string,
    public returnPolicy?: string,
    public thumbnail?: string,
    public reviews: Review[] = [],
  ) {}

  get mainImage(): string {
    return this.images[0] ?? ''
  }

  get formattedPrice(): string {
    return `$${this.price.toFixed(2).replace('.', ',')}`
  }

  get formattedRating(): number {
    return Math.round(this.rating * 10) / 10
  }

  get reviewsLen(): string {
    return `${this.reviews.length} reseñas`
  }
}
