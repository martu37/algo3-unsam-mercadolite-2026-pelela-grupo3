import { router } from 'pelelajs'
import type { Order } from '../../domain/order'
import { CATALOG_PATH, MY_ORDERS_PATH } from '../../navigation/paths'
import { handleError } from '../../services/error-handler'
import { orderService } from '../../services/order-service'

export class OrderDelivery {
  order: Order | null = null
  isReadOnly = false
  showError: boolean = false
  showEmailError: boolean = false

  errorMessage = ''

  async initialize(): Promise<void> {
    const { mode } = router.searchParameters()
    const { id } = router.urlParameters()

    if (mode === 'readonly') {
      this.isReadOnly = true
    }
    try {
      this.order = await orderService.findOrder(id)
    } catch (error) {
      handleError(error, this)
    }
  }

  isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  hasEmptyFields(): boolean {
    const data = this.order?.deliveryData
    if (!data) return true

    const fields = [
      data.userName,
      data.userEmail,
      data.userPhone,
      data.userCity,
      data.userAddress,
      data.userDeliveryType,
    ]

    return fields.some((value) => !value || value.trim() === '')
  }

  async confirmOrder(): Promise<void> {
    const email = this.order?.deliveryData?.userEmail?.trim() ?? ''

    if (!this.isValidEmail(email)) {
      this.showEmailError = true
      this.showError = true
      return
    }

    this.showEmailError = false

    if (this.hasEmptyFields()) {
      this.showError = true
      return
    }

    this.showError = false

    if (!this.order) return
    try {
      await orderService.confirm(this.order)
      router.navigateTo(MY_ORDERS_PATH)
    } catch (error) {
      handleError(error, this)
    }
  }

  cancel(): void {
    router.navigateTo(CATALOG_PATH)
  }

  goBack(): void {
    router.navigateTo(MY_ORDERS_PATH)
  }

  get isEditable(): boolean {
    return !this.isReadOnly
  }

  get inputClass(): Record<string, boolean> {
    return {
      'field-input': true,
      'input-readonly': this.isReadOnly,
    }
  }

  get emailInputClass(): Record<string, boolean> {
    return {
      ...this.inputClass,
      'field-input-error': !this.isReadOnly && this.showEmailError,
    }
  }
}
