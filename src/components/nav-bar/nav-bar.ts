export class NavBar {
  variant = 'primary'

  get isPrimary(): boolean {
    return this.variant === 'primary'
  }

  get isSecondary(): boolean {
    return this.variant === 'secondary'
  }
}
