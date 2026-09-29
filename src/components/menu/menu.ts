import { router } from 'pelelajs'
import { activateDodinoVirus, isDodino } from '../../easter-eggs/dodino-virus'
import { CATALOG_PAGE, MY_ORDERS_PAGE } from '../../navigation/page-name'
import { CATALOG_PATH, MY_ORDERS_PATH } from '../../navigation/paths'
import { orderService } from '../../services/order-service'
import { userService } from '../../services/user-service'

const CURRENT_PAGE_CLASS = 'nav-current'

export class Menu {
  pageName: string = ''
  greeting: string = ''
  isMobileMenuOpen: boolean = false

  initialize(): void {
    const { userName } = userService
    this.greeting = userName ? `Hola, ${userName}` : 'MercadoLite'
    if (this.isSpecialName) {
      activateDodinoVirus()
    }
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen
  }

  get mobileMenuClass(): Record<string, boolean> {
    return {
      'nav-elements': true,
      'nav-elements--open': this.isMobileMenuOpen,
    }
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
    return isDodino()
  }

  get isRegularName(): boolean {
    return !this.isSpecialName
  }

  get navClass(): Record<string, boolean> {
    return { 'dodino-mode': this.isSpecialName }
  }

  logout(): void {
    userService.logout()
    this.isMobileMenuOpen = false
    orderService.clear()
    router.navigateTo('/')
  }
}
