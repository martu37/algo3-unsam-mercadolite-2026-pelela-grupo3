import { Delivery, type DeliveryJSON } from './delivery'
import { Product } from './product'
export type OrderStatus = 'pending' | 'shipped' | 'canceled'

export type OrderJSON = {
  id: number
  trackingNumber: string
  customer: string
  destination: string
  product: string
  productId: number
  unitPrice: number
  quantity: number
  total: number
  date: string
  status: 'PENDING' | 'SHIPPED' | 'CANCELED'
  statusDescription: string
  userName: string
}

export type NewOrderJSON = {
  customer: string
  destination: string
  product: string
  userName: string
  productId: number
  unitPrice: number
  quantity: number
}

const STATUS_FROM_JSON: Record<OrderJSON['status'], OrderStatus> = {
  PENDING: 'pending',
  SHIPPED: 'shipped',
  CANCELED: 'canceled',
}

const STATUS_LABELS: Record<OrderStatus, string> = {
  pending: 'Pendiente',
  shipped: 'Enviado',
  canceled: 'Cancelado',
}

export class Order {
  id: string | null = null
  deliveryData: Delivery = new Delivery()

  static fromJSON(json: OrderJSON): Order {
    const order = new Order(
      Product.fromSummary(json.productId, json.product, json.unitPrice, ''),
      json.quantity,
      json.date,
      STATUS_FROM_JSON[json.status],
    )
    order.id = String(json.id)
    order.deliveryData = Delivery.fromSummary(json.customer, json.destination)
    return order
  }

  toJSON(userName: string): NewOrderJSON {
    return {
      customer: this.deliveryData.userName,
      destination: this.deliveryData.destination,
      product: this.product.title,
      userName,
      productId: this.product.id,
      unitPrice: this.product.price,
      quantity: this.quantity,
    }
  }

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

  get isPending(): boolean {
    return this.status === 'pending'
  }

  get statusClass(): string {
    return `status-${this.status}`
  }

  get statusLabel(): string {
    return STATUS_LABELS[this.status]
  }

  get formattedTotal(): string {
    return `$${this.total.toFixed(2).replace('.', ',')}`
  }

  get formattedDate(): string {
    return new Date(this.date).toLocaleDateString('es-AR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    })
  }
}
