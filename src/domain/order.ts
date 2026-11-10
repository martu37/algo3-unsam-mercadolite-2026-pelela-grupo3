import { Delivery, type DeliveryJSON } from './delivery'
import { Product } from './product'
export type OrderStatus = 'pending' | 'shipped' | 'canceled'

export type OrderJSON = DeliveryJSON & {
  id: number
  trackingNumber: string
  product: string
  productId: number
  thumbnail: string
  unitPrice: number
  quantity: number
  total: number
  date: string
  status: 'PENDING' | 'SHIPPED' | 'CANCELED'
  statusDescription: string
  userName: string
}

export type NewOrderJSON = DeliveryJSON & {
  product: string
  productId: number
  thumbnail: string
  unitPrice: number
  quantity: number
  userName: string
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
      Product.fromSummary(json.productId, json.product, json.unitPrice, json.thumbnail),
      json.quantity,
      json.date,
      STATUS_FROM_JSON[json.status],
    )
    order.id = String(json.id)
    order.deliveryData = Delivery.fromJSON(json)
    return order
  }

  toJSON(userName: string): NewOrderJSON {
    return {
      ...this.deliveryData.toJSON(),
      product: this.product.title,
      productId: this.product.id,
      thumbnail: this.product.thumbnail ?? this.product.mainImage,
      unitPrice: this.product.price,
      quantity: this.quantity,
      userName,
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
    return `Pedido #${this.id}`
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
