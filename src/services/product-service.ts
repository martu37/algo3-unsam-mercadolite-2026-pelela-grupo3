import { Product, Review } from '../model/product'

const BASE_URL = 'https://dummyjson.com'

type ReviewJson = {
  reviewerName: string
  rating: number
  comment: string
  date: string
}

type ProductJson = {
  id: number
  title: string
  description: string
  category: string
  price: number
  discountPercentage: number
  rating: number
  stock: number
  sku: string
  shippingInformation: string
  returnPolicy: string
  availabilityStatus: string
  minimumOrderQuantity: number
  images: string[]
  reviews: ReviewJson[]
}

const toReview = (json: ReviewJson): Review =>
  new Review({
    reviewerName: json.reviewerName,
    rating: json.rating,
    comment: json.comment,
    date: json.date,
  })

const toProduct = (json: ProductJson): Product =>
  new Product({
    id: json.id,
    title: json.title,
    description: json.description,
    category: json.category,
    listPrice: json.price,
    discountPercentage: json.discountPercentage,
    rating: json.rating,
    stock: json.stock,
    sku: json.sku,
    shippingInformation: json.shippingInformation,
    returnPolicy: json.returnPolicy,
    availabilityStatus: json.availabilityStatus,
    minimumOrderQuantity: json.minimumOrderQuantity,
    images: json.images,
    reviews: json.reviews.map(toReview),
  })

export const productService = {
  async findById(id: string): Promise<Product> {
    const response = await fetch(`${BASE_URL}/products/${id}`)
    if (!response.ok) {
      throw new Error(`No pudimos traer el producto ${id} (HTTP ${response.status})`)
    }
    return toProduct((await response.json()) as ProductJson)
  },
}
