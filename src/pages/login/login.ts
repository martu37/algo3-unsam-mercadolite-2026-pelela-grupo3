import { router } from 'pelelajs'
import { CATALOG_PATH } from '../../paths'
import { orderService } from '../../services/order-service'

export class Login {
  newUserName: string = ''
  showError: boolean = false

  loginUser(): void {
    const input = document.getElementById('userNameInput')
    const trimmedName = this.newUserName.trim()

    if (!trimmedName) {
      this.showError = true
      input?.classList.add('field-input-error')
      return
    }

    this.showError = false
    input?.classList.remove('field-input-error')
    this.newUserName = trimmedName
    localStorage.setItem('userName', trimmedName)
    router.navigateTo(CATALOG_PATH)
  }
}
