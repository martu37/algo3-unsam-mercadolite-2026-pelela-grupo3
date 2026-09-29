const USER_NAME_KEY = 'userName'

class UserService {
  get userName(): string {
    return localStorage.getItem(USER_NAME_KEY) ?? ''
  }

  login(userName: string): void {
    localStorage.setItem(USER_NAME_KEY, userName)
  }
  logout(): void {
    localStorage.removeItem(USER_NAME_KEY)
  }
}

export const userService: UserService = new UserService()
