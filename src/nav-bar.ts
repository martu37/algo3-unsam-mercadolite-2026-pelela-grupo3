export class NavBar {
    variant = 'primary'

    get isPrimary() {
        return this.variant === 'primary'
    }

    get isSecondary() {
        return this.variant === 'secondary'
    }
}