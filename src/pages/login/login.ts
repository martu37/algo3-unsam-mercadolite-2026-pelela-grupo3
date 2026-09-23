import { router } from 'pelelajs'
import { orderService } from '../../services/order-service'
export class Login {
  newUserName: string = ''

  loginUser(): void {
    this.newUserName = this.newUserName
    localStorage.setItem('userName', this.newUserName)
    router.navigateTo(`/catalog`)
  }
}
