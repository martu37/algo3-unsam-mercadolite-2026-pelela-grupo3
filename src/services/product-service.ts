import { Product } from '../domain/product'
import { Review } from '../domain/review'

const API_BASE_URL = 'https://dummyjson.com/'
const API_VERSION = ''

type ProductsJSON = {
  products: ProductJSON[]
  total: number
  skip: number
  limit: number
}

type Reviews = {
  reviews: ReviewInd[]
}

type Dimensions = {
  width: number
  height: number
  depth: number
}

type ReviewInd = {
  rating: number
  comment: string
  date: string
  reviewerName: string
  reviewerEmail: string
}

type Meta = {
  createdAt: string
  updatedAt: string
  barcode: string
  qrCode: string
}

type ProductJSON = {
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
  reviews: ReviewInd[]
  returnPolicy: string
  minimumOrderQuantity: number
  meta: Meta
  thumbnail: string
  images: string[]
}

export class HttpError extends Error {
  readonly user: boolean

  constructor(mensaje: string, options: { cause?: unknown; user: boolean }) {
    super(mensaje, { cause: options.cause })
    this.user = options.user
  }
}

class ProductService {
  async allProducts(limit: number = 30, skip: number = 0): Promise<Product[]> {
    const { products } = await this.get<ProductsJSON>(
      `${API_BASE_URL}/${API_VERSION}/products?limit=${limit}&skip=${skip}`,
    )
    return products.map(toProduct)
  }

  async dataProduct(idProduct: number): Promise<Product> {
    const response = await this.get<ProductJSON>(
      `${API_BASE_URL}/${API_VERSION}/products/${idProduct}`,
    )
    return toProduct(response)
  }

  async reviewsProduct(idProduct: number): Promise<Review[]> {
    const { reviews } = await this.get<Reviews>(
      `${API_BASE_URL}/${API_VERSION}/products/${idProduct}`, //
    )
    return reviews.map(toReviews)
  }

  private async get<T>(url: string): Promise<T> {
    try {
      const response = await fetch(url)

      if (!response.ok) {
        const errorBody = await response.text().catch(() => '')
        throw this.buildHttpError(response, errorBody)
      }

      return (await response.json()) as T
    } catch (error) {
      if (error instanceof HttpError) {
        throw error
      }

      throw new Error('No pudimos conectar con el servidor. Probá de nuevo en unos minutos.', {
        cause: error,
      })
    }
  }

  private buildHttpError(response: Response, body: string): HttpError {
    const detail = this.detailFrom(body)
    const user = response.status < 500
    const message = user
      ? (detail ?? `No se encontró lo que buscás (error ${response.status}).`)
      : 'Ocurrió un error en el servidor. Probá de nuevo en unos minutos.'
    return new HttpError(message, {
      cause: new Error(`HTTP ${response.status}${detail ? `: ${detail}` : ''}`),
      user,
    })
  }

  private detailFrom(body: string): string | undefined {
    if (!body) {
      return undefined
    }
    try {
      const { error, message } = JSON.parse(body) as {
        error?: string
        message?: string
      }
      return message || error || body
    } catch {
      return body
    }
  }
}

const toProduct = (json: ProductJSON): Product =>
  new Product(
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
  )

const toReviews = (json: ReviewInd): Review =>
  new Review(
    json.rating,
    json.comment,
    json.date,
    json.reviewerName,
    json.reviewerEmail, //
  )

export const productService: ProductService = new ProductService()
