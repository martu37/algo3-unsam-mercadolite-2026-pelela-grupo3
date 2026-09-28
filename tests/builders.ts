import { Order, type OrderStatus } from '../src/domain/order'
import { Product } from '../src/domain/product'

type DatosProducto = {
  id?: number
  title?: string
  price?: number
  rating?: number
  stock?: number
  images?: string[]
  minimumOrderQuantity?: number
  discountPercentage?: number
}

export const unProducto = (datos: DatosProducto = {}): Product => {
  const {
    id = 1,
    title = 'Mouse inalambrico',
    price = 100,
    rating = 4.5,
    stock = 10,
    images = ['mouse.jpg'],
    minimumOrderQuantity = 1,
    discountPercentage,
  } = datos
  return new Product(
    id,
    title,
    'electronics',
    price,
    rating,
    stock,
    images,
    minimumOrderQuantity,
    undefined,
    discountPercentage,
  )
}

type DatosPedido = {
  id?: string
  product?: Product
  quantity?: number
  status?: OrderStatus
}

export const unPedido = (datos: DatosPedido = {}): Order => {
  const { id = 'abcdef123456', product = unProducto(), quantity = 2, status = 'pending' } = datos
  const pedido = new Order(product, quantity, '2024-05-23T12:00:00', status)
  pedido.id = id
  return pedido
}
