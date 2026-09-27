import { Delivery } from './delivery'
import type { Product } from './product'
export type OrderStatus = 'confirmed' | 'pending' | 'canceled'

export class Order {
  id: number | null = null
  deliveryData: Delivery = new Delivery()

  constructor(
    public product: Product,
    public quantity: number,
    public date: string,
    public status: OrderStatus,
  ) {}

  get total(): number {
    return this.product.price * this.quantity
  }

  get label(): string {
    return `Pedido #${this.id}`
  }

  get statusClass(): string {
    switch (this.status) {
      case 'confirmed':
        return 'status-confirmed'
      case 'canceled':
        return 'status-canceled'
      default:
        return 'status-pending'
    }
  }

  get statusLabel(): string {
    switch (this.status) {
      case 'confirmed':
        return 'Confirmado'
      case 'canceled':
        return 'Cancelado'
      default:
        return 'Pendiente'
    }
  }
  get formattedTotal(): string {
    return `$${this.total.toFixed(2).replace('.', ',')}`
  }

  get formattedDate(): string {
    return new Date(this.date).toLocaleDateString('es-AR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  }
}
