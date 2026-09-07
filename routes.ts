import type { RouteDefinition } from 'pelelajs'
import { Catalog } from './src/catalog'
import { ProductDetail } from './src/product-detail'

export const routes: RouteDefinition[] = [
  { path: '/', component: Catalog },
  { path: '/products/:id', component: ProductDetail },
  { path: '*', component: Catalog},
]