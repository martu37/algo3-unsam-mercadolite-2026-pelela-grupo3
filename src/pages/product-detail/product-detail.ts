import { router } from 'pelelajs'

export class ProductDetail {
  navBarVariant = 'secondary'

  makeOrder(): void {
    router.navigateTo('/make-order')
  }
}
