import { Product, type ProductJSON } from '../domain/product'
import { API_BASE_URL, getJSON } from './http-client'

type ProductsJSON = {
  products: ProductJSON[]
  total: number
  skip: number
  limit: number
}

export type ProductPage = {
  products: Product[]
  total: number
}

class ProductService {
  async getPage(limit: number, skip: number): Promise<ProductPage> {
    const { products, total } = await getJSON<ProductsJSON>(
      `${API_BASE_URL}/products?limit=${limit}&skip=${skip}`,
    )
    return { products: products.map(Product.fromJSON), total }
  }

  async search(term: string): Promise<Product[]> {
    const { products } = await getJSON<ProductsJSON>(
      `${API_BASE_URL}/products/search?q=${encodeURIComponent(term)}&limit=0`,
    )
    return products.map(Product.fromJSON)
  }

  async getById(id: number): Promise<Product> {
    return Product.fromJSON(await getJSON<ProductJSON>(`${API_BASE_URL}/products/${id}`))
  }
}

export const productService: ProductService = new ProductService()
