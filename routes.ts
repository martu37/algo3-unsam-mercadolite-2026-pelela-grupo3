import type { RouteDefinition } from 'pelelajs'
import { AppLayout } from './src/components/layout/app-layout'
import { Catalog } from './src/pages/catalog/catalog'
import { Login } from './src/pages/login/login'
import { MakeOrder } from './src/pages/make-order/make-order'
import { MyOrders } from './src/pages/my-orders/my-orders'
import { ProductDetail } from './src/pages/product-detail/product-detail'

export const routes: RouteDefinition[] = [
  {
    path: '/',
    layout: AppLayout,
    children: [
      { path: '/catalog', component: Catalog },
      { path: '/products/:id', component: ProductDetail },
      { path: '/make-order/:id', component: MakeOrder },
      { path: '/my-orders', component: MyOrders },
    ],
  },
  { path: '/', component: Login },
  { path: '*', component: Catalog },
]
