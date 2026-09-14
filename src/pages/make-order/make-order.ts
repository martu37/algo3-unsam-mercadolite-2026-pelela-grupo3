import { router } from 'pelelajs'

export class MakeOrder {
  showBack: boolean = true
  showSearchBar: boolean = true

  confirmOrder(): void {
    router.navigateTo('/my-orders')
  }

  cancel(): void {
    router.navigateTo('/catalog')
  }
}
