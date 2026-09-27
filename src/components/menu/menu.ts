import { router } from 'pelelajs'
import { CATALOG_PAGE, MY_ORDERS_PAGE } from '../../pages/page-name'

const CURRENT_PAGE_CLASS = 'nav-current'

export class Menu {
  pageName: string = ''

  get catalogClass(): string {
    return this.pageName === CATALOG_PAGE ? CURRENT_PAGE_CLASS : ''
  }

  get myOrdersClass(): string {
    return this.pageName === MY_ORDERS_PAGE ? CURRENT_PAGE_CLASS : ''
  }

  goToCatalog(): void {
    router.navigateTo('/catalog')
  }

  goToMyOrders(): void {
    router.navigateTo('/my-orders')
  }
}
