import { router } from 'pelelajs'
import { CATALOG_PAGE, MY_ORDERS_PAGE } from '../../navigation/page-name'
import { CATALOG_PATH, MY_ORDERS_PATH } from '../../navigation/paths'
import { userService } from '../../services/user-service'

const CURRENT_PAGE_CLASS = 'nav-current'

export class Menu {
  pageName: string = ''
  greeting: string = ''

  initialize(): void {
    const { userName } = userService
    this.greeting = userName ? `Hola, ${userName}` : 'MercadoLite'
  }

  get catalogClass(): string {
    return this.pageName === CATALOG_PAGE ? CURRENT_PAGE_CLASS : ''
  }

  get myOrdersClass(): string {
    return this.pageName === MY_ORDERS_PAGE ? CURRENT_PAGE_CLASS : ''
  }

  goToCatalog(): void {
    router.navigateTo(CATALOG_PATH)
  }

  goToMyOrders(): void {
    router.navigateTo(MY_ORDERS_PATH)
  }

  get isSpecialName(): boolean {
    return userService.userName.toLowerCase() === 'dodino'
  }

  get isRegularName(): boolean {
    return !this.isSpecialName
  }

  get navClass(): Record<string, boolean> {
    return { 'dodino-mode': this.isSpecialName }
  }
}
