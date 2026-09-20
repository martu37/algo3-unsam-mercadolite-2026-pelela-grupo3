import { describe, expect, it } from 'vitest'
import { Order, type OrderStatus } from '../src/domain/order'
import type { Product } from '../src/domain/product'

// Order sólo le pide el precio al producto: alcanza con un doble mínimo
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

    it('devuelve el precio del producto si se pide una sola unidad', () => {
      expect(unPedido({ price: 100, quantity: 1 }).total).toBe(100)
    })

    it('da cero si la cantidad es cero', () => {
      expect(unPedido({ price: 100, quantity: 0 }).total).toBe(0)
    })

    it('multiplica precios con decimales', () => {
      expect(unPedido({ price: 9.99, quantity: 3 }).total).toBe(29.97)
    })

    it('no redondea: arrastra el error de los flotantes', () => {
      // el redondeo es responsabilidad de formattedTotal, no de total
      expect(unPedido({ price: 0.1, quantity: 3 }).total).toBe(0.30000000000000004)
    })
  })

  describe('formattedTotal', () => {
    it('formatea el total con dos decimales y coma', () => {
      expect(unPedido({ price: 100, quantity: 2 }).formattedTotal).toBe('$200,00')
    })

    it('formatea un total con centavos', () => {
      expect(unPedido({ price: 9.99, quantity: 3 }).formattedTotal).toBe('$29,97')
    })

    it('limpia el error de los flotantes que arrastra total', () => {
      expect(unPedido({ price: 0.1, quantity: 3 }).formattedTotal).toBe('$0,30')
    })

    it('muestra cero con sus dos decimales', () => {
      expect(unPedido({ price: 100, quantity: 0 }).formattedTotal).toBe('$0,00')
    })

    it('no separa los miles', () => {
      expect(unPedido({ price: 1500, quantity: 10 }).formattedTotal).toBe('$15000,00')
    })
  })

  describe('label', () => {
    it('arma la etiqueta con el número de pedido', () => {
      expect(unPedido({ id: 7 }).label).toBe('Pedido #7')
    })

    it('no maquilla el id cero', () => {
      expect(unPedido({ id: 0 }).label).toBe('Pedido #0')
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
      // el ternario no distingue un estado inesperado de uno pendiente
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

  describe('formattedDate', () => {
    it('formatea la fecha en día, mes abreviado y año', () => {
      expect(unPedido({ date: '2024-05-23T12:00:00' }).formattedDate).toBe('23 de may de 2024')
    })

    it('no completa el día con cero a la izquierda', () => {
      expect(unPedido({ date: '2024-01-05T12:00:00' }).formattedDate).toBe('5 de ene de 2024')
    })

    it('abrevia septiembre con cuatro letras', () => {
      expect(unPedido({ date: '2024-09-01T12:00:00' }).formattedDate).toBe('1 de sept de 2024')
    })

    it('formatea el último día del año sin adelantarlo', () => {
      expect(unPedido({ date: '2024-12-31T12:00:00' }).formattedDate).toBe('31 de dic de 2024')
    })

    it('muestra Invalid Date en vez de fallar si la fecha es inválida', () => {
      expect(unPedido({ date: 'no-soy-fecha' }).formattedDate).toBe('Invalid Date')
    })

    it('muestra Invalid Date si la fecha viene vacía', () => {
      expect(unPedido({ date: '' }).formattedDate).toBe('Invalid Date')
    })
  })

  describe('constructor', () => {
    it('asigna cada parámetro posicional al campo que corresponde', () => {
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
