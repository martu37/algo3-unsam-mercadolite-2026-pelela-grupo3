import type { RouteDefinition } from 'pelelajs'
import { About } from './src/about'
import { AppLayout } from './src/components/layout/app-layout'
import {
  CATALOG_PATH,
  MAKE_ORDER_PATH,
  MY_ORDERS_PATH,
  PRODUCTS_PATH,
} from './src/navigation/paths'
import { Catalog } from './src/pages/catalog/catalog'
import { Login } from './src/pages/login/login'
import { MakeOrder } from './src/pages/make-order/make-order'
import { MyOrders } from './src/pages/my-orders/my-orders'
import { NotFound } from './src/pages/not-found/not-found'
import { ProductDetail } from './src/pages/product-detail/product-detail'
export const routes: RouteDefinition[] = [
  {
    path: '/',
    layout: AppLayout,
    children: [
      { path: CATALOG_PATH, component: Catalog },
      { path: `${PRODUCTS_PATH}/:id`, component: ProductDetail },
      { path: `${MAKE_ORDER_PATH}/:id`, component: MakeOrder },
      { path: MY_ORDERS_PATH, component: MyOrders },
      { path: 'about', component: About },
    ],
  },
  { path: '/', component: Login },
  { path: '*', component: NotFound },
]
