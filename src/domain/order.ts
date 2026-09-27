import { Delivery } from './delivery'
import type { Product } from './product'
export type OrderStatus = 'confirmed' | 'pending'

export class Order {
  id: string | null = null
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
    return this.status === 'confirmed' ? 'status-confirmed' : 'status-pending'
  }

  get statusLabel(): string {
    return this.status === 'confirmed' ? 'Confirmado' : 'Pendiente'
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
