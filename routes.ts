import type { RouteDefinition } from 'pelelajs'
import { Catalog } from './src/pages/catalog/catalog'
import { Login } from './src/pages/login/login'
import { MakeOrder } from './src/pages/make-order/make-order'
import { ProductDetail } from './src/pages/product-detail/product-detail'

export const routes: RouteDefinition[] = [
  { path: '/', component: Login },
  { path: '/catalog', component: Catalog },
  { path: '/products/:id', component: ProductDetail },
  { path: '/make-order', component: MakeOrder },
  { path: '*', component: Catalog },
]
