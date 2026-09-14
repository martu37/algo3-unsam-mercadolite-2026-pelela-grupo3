import { router } from 'pelelajs'

export class MakeOrder {
  navBarVariant = 'secondary'

  confirmOrder(): void {
    router.navigateTo('/my-orders')
  }

  cancel(): void {
    router.navigateTo('/catalog')
  }
}
