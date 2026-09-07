import type { RouteDefinition } from 'pelelajs'
import { ProductDetail } from './src/product-detail'

export const routes: RouteDefinition[] = [
  { path: '/', component: ProductDetail },
  { path: '/products/:id', component: ProductDetail },
  { path: '*', component: ProductDetail },
]
