import { router } from 'pelelajs'

const CATALOG_PATH = '/catalog'
const MY_ORDERS_PATH = '/my-orders'
const CURRENT_PATH = 'nav-current'

export const isCurrentPath = (currentPath: string, linkPath: string): boolean =>
  currentPath === linkPath

export class Menu {
  get CurrentPath(): string {
    return window.location.pathname
  }

  get catalogClass(): string {
    return isCurrentPath(this.CurrentPath, CATALOG_PATH) ? CURRENT_PATH : ''
  }

  get myOrdersClass(): string {
    return isCurrentPath(this.CurrentPath, MY_ORDERS_PATH) ? CURRENT_PATH : ''
  }

  goToCatalog(): void {
    router.navigateTo('/catalog')
  }

  goToMyOrders(): void {
    router.navigateTo('/my-orders')
  }
}
