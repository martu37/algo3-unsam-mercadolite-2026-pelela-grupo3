import { router } from 'pelelajs'
import { CATALOG_PATH } from '../../navigation/paths'
import { userService } from '../../services/user-service'

export class Login {
  newUserName: string = ''
  showError: boolean = false

  get inputClass(): Record<string, boolean> {
    return { 'field-input-error': this.showError }
  }

  loginUser(): void {
    const trimmedName = this.newUserName.trim()

    if (!trimmedName) {
      this.showError = true
      return
    }

    this.showError = false
    this.newUserName = trimmedName
    userService.login(trimmedName)
    localStorage.setItem('userName', trimmedName)
    router.navigateTo(CATALOG_PATH)
  }
}
