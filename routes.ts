import type { RouteDefinition } from 'pelelajs'
import { Catalog } from './src/catalog'
import { Login } from './src/login'
import { ProductDetail } from './src/product-detail'

export const routes: RouteDefinition[] = [
  { path: '/', component: Login },
  { path: '/catalog', component: Catalog },
  { path: '/products/:title', component: ProductDetail },
  { path: '*', component: Catalog },
]
