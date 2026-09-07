const FULL_STAR = '★'
const EMPTY_STAR = '☆'
const MAX_STARS = 5

export const starsFor = (rating: number): string => {
  const rounded = Math.min(Math.max(Math.round(rating), 0), MAX_STARS)
  return FULL_STAR.repeat(rounded) + EMPTY_STAR.repeat(MAX_STARS - rounded)
}

export const formatPrice = (amount: number): string => `$${amount.toFixed(2).replace('.', ',')}`

export type ReviewData = {
  reviewerName: string
  rating: number
  comment: string
  date: string
}

export class Review {
  reviewerName = ''
  rating = 0
  comment = ''
  date = ''

  constructor(data: Partial<ReviewData> = {}) {
    Object.assign(this, data)
  }

  get stars(): string {
    return starsFor(this.rating)
  }

  get initial(): string {
    return this.reviewerName.charAt(0).toUpperCase()
  }

  get formattedDate(): string {
    return new Date(this.date).toLocaleDateString('es-AR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  }
}

export type ProductData = {
  id: number
  title: string
  description: string
  category: string
  listPrice: number
  discountPercentage: number
  rating: number
  stock: number
  sku: string
  shippingInformation: string
  returnPolicy: string
  availabilityStatus: string
  minimumOrderQuantity: number
  images: string[]
  reviews: Review[]
}

export class Product {
  id = 0
  title = ''
  description = ''
  category = ''
  listPrice = 0
  discountPercentage = 0
  rating = 0
  stock = 0
  sku = ''
  shippingInformation = ''
  returnPolicy = ''
  availabilityStatus = ''
  minimumOrderQuantity = 1
  images: string[] = []
  reviews: Review[] = []

  constructor(data: Partial<ProductData> = {}) {
    Object.assign(this, data)
  }

  get price(): number {
    return this.listPrice * (1 - this.discountPercentage / 100)
  }

  get formattedPrice(): string {
    return formatPrice(this.price)
  }

  get formattedListPrice(): string {
    return formatPrice(this.listPrice)
  }

  get discountLabel(): string {
    return `-${Math.round(this.discountPercentage)}%`
  }

  get stars(): string {
    return starsFor(this.rating)
  }

  get formattedRating(): string {
    return this.rating.toFixed(1)
  }

  get reviewsLabel(): string {
    return `${this.reviews.length} reseñas`
  }

  get reviewsCountLabel(): string {
    return `· ${this.reviewsLabel}`
  }

  get skuLabel(): string {
    return `SKU: ${this.sku}`
  }

  get stockLabel(): string {
    return `— ${this.stock} disponibles`
  }

  get inStock(): boolean {
    return this.stock > 0
  }

  get minimumOrderLabel(): string {
    return `Pedido mínimo: ${this.minimumOrderQuantity} unidades`
  }
}
