import { router } from 'pelelajs'
import type { Order } from '../../domain/order'
import { orderService } from '../../services/order-service'

export class OrderDelivery {
  isReadOnly = false

  initialize(query?: Record<string, string>): void {
    const { mode } = router.searchParameters()

    if (mode === 'readonly') {
      this.isReadOnly = true
    }
  }

  confirmOrder(): void {
    router.navigateTo('/my-orders')
  }

  cancel(): void {
    router.navigateTo('/catalog')
  }

  get inputClass(): Record<string, boolean> {
    return {
      'field-input': true, // La clase base siempre está activa
      'input-readonly': this.isReadOnly, // Solo se activa si es modo lectura
    }
  }
}
