import type { RouteDefinition } from 'pelelajs'
import { Catalog } from './src/catalog'
import { ProductDetail } from './src/product-detail'
import { Login } from './src/login'

export const routes: RouteDefinition[] = [
  { path: '/', component: Catalog },
  { path: '/products/:id', component: ProductDetail },
  { path: '/login', component: Login },
  { path: '*', component: Catalog},
]