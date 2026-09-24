import { describe, expect, it } from 'vitest'
import { Order, type OrderStatus } from '../src/domain/order'
import type { Product } from '../src/domain/product'

const unProducto = (price: number): Product => ({ price }) as unknown as Product

type DatosPedido = {
  id?: number
  price?: number
  quantity?: number
  date?: string
  status?: OrderStatus
}

const unPedido = (datos: DatosPedido = {}): Order => {
  const {
    id = 1,
    price = 100,
    quantity = 2,
    date = '2024-05-23T12:00:00',
    status = 'confirmed',
  } = datos
  return new Order(id, unProducto(price), quantity, date, status)
}

describe('Order', () => {
  describe('total', () => {
    it('multiplica el precio del producto por la cantidad', () => {
      expect(unPedido({ price: 100, quantity: 2 }).total).toBe(200)
    })

    it('multiplica precios con decimales', () => {
      expect(unPedido({ price: 9.99, quantity: 3 }).total).toBe(29.97)
    })
  })

  describe('formattedTotal', () => {
    it('formatea el total con dos decimales y coma', () => {
      expect(unPedido({ price: 100, quantity: 2 }).formattedTotal).toBe('$200,00')
    })
  })

  describe('label', () => {
    it('arma la etiqueta con el número de pedido', () => {
      expect(unPedido({ id: 7 }).label).toBe('Pedido #7')
    })
  })

  describe('statusClass', () => {
    it('devuelve la clase de confirmado', () => {
      expect(unPedido({ status: 'confirmed' }).statusClass).toBe('status-confirmed')
    })

    it('devuelve la clase de pendiente', () => {
      expect(unPedido({ status: 'pending' }).statusClass).toBe('status-pending')
    })

    it('trata como pendiente cualquier estado que no sea confirmado', () => {
      expect(unPedido({ status: 'cancelado' as OrderStatus }).statusClass).toBe('status-pending')
    })
  })

  describe('statusLabel', () => {
    it('traduce confirmed', () => {
      expect(unPedido({ status: 'confirmed' }).statusLabel).toBe('Confirmado')
    })

    it('traduce pending', () => {
      expect(unPedido({ status: 'pending' }).statusLabel).toBe('Pendiente')
    })

    it('muestra Pendiente ante un estado inesperado', () => {
      expect(unPedido({ status: 'cancelado' as OrderStatus }).statusLabel).toBe('Pendiente')
    })
  })

  describe('constructor', () => {
    it('asigna cada parametro posicional al campo que corresponde', () => {
      const producto = unProducto(250)
      const pedido = new Order(7, producto, 3, '2024-05-23T12:00:00', 'pending')

      expect(pedido.id).toBe(7)
      expect(pedido.product).toBe(producto)
      expect(pedido.quantity).toBe(3)
      expect(pedido.date).toBe('2024-05-23T12:00:00')
      expect(pedido.status).toBe('pending')
    })
  })
})
