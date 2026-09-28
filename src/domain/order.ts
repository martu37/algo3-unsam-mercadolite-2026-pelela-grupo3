import { Delivery } from './delivery'
import type { Product } from './product'
export type OrderStatus = 'pending' | 'canceled'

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
    return `Pedido #${this.id?.slice(0, 8)}`
  }

  get isCanceled(): boolean {
    return this.status === 'canceled'
  }

  get statusClass(): string {
    return this.status === 'canceled' ? 'status-canceled' : 'status-pending'
  }

  get statusLabel(): string {
    return this.status === 'canceled' ? 'Cancelado' : 'Pendiente'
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
