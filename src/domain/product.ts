import { Review, type ReviewJSON } from './review'

type Dimensions = {
  width: number
  height: number
  depth: number
}

type Meta = {
  createdAt: string
  updatedAt: string
  barcode: string
  qrCode: string
}

export type ProductJSON = {
  id: number
  title: string
  description: string
  category: string
  price: number
  discountPercentage: number
  rating: number
  stock: number
  tags: string[]
  brand: string
  sku: string
  weight: number
  dimensions: Dimensions
  warrantyInformation: string
  shippingInformation: string
  availabilityStatus: string
  reviews: ReviewJSON[]
  returnPolicy: string
  minimumOrderQuantity: number
  meta: Meta
  thumbnail: string
  images: string[]
}

export class Product {
  constructor(
    public id: number,
    public title: string,
    public category: string,
    public price: number,
    public rating: number,
    public stock: number,
    public images: string[],
    public minimumOrderQuantity: number,
    public description?: string,
    public discountPercentage?: number,
    public sku?: string,
    public shippingInformation?: string,
    public availabilityStatus?: string,
    public returnPolicy?: string,
    public thumbnail?: string,
    public reviews: Review[] = [],
  ) {}

  static fromJSON(json: ProductJSON): Product {
    return new Product(
      json.id,
      json.title,
      json.category,
      json.price,
      json.rating,
      json.stock,
      json.images,
      json.minimumOrderQuantity,
      json.description,
      json.discountPercentage,
      json.sku,
      json.shippingInformation,
      json.availabilityStatus,
      json.returnPolicy,
      json.thumbnail,
      json.reviews.map(Review.fromJSON),
    )
  }

  static fromSummary(id: number, title: string, price: number, thumbnail: string): Product {
    const product = new Product(id, title, '', price, 0, 0, [thumbnail], 0)
    return product
  }

  get mainImage(): string {
    return this.images[0] ?? ''
  }

  get formattedPrice(): string {
    return `$${this.price.toFixed(2).replace('.', ',')}`
  }

  get formattedRating(): number {
    return Math.round(this.rating * 10) / 10
  }

  get formattedDiscountPercentage(): string {
    return `${Math.round(this.discountPercentage || 0)}%`
  }

  get oldPrice(): number {
    if (this.discountPercentage) {
      return this.price / (1 - this.discountPercentage / 100)
    }
    return 0
  }

  get formattedOldPrice(): number {
    return Math.round(this.oldPrice * 100) / 100
  }

  get reviewsLen(): string {
    return `${this.reviews.length} reseñas`
  }
}
