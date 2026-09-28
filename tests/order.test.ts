import { describe, expect, it } from 'vitest'
import { unPedido, unProducto } from './builders'

describe('Order', () => {
  it('calcula el total multiplicando precio por cantidad', () => {
    expect(unPedido({ product: unProducto({ price: 9.99 }), quantity: 3 }).total).toBe(29.97)
  })

  it('formatea el total con coma decimal', () => {
    expect(unPedido({ product: unProducto({ price: 100 }), quantity: 2 }).formattedTotal).toBe(
      '$200,00',
    )
  })

  it('muestra solo los primeros 8 caracteres del id en la etiqueta', () => {
    expect(unPedido({ id: 'abcdef123456' }).label).toBe('Pedido #abcdef12')
  })

  it('formatea la fecha en castellano', () => {
    expect(unPedido().formattedDate).toBe('23 de may de 2024')
  })

  describe('estado', () => {
    it('un pedido pendiente no esta cancelado', () => {
      const pedido = unPedido({ status: 'pending' })

      expect(pedido.isCanceled).toBe(false)
      expect(pedido.statusLabel).toBe('Pendiente')
      expect(pedido.statusClass).toBe('status-pending')
    })

    it('un pedido cancelado se muestra como cancelado', () => {
      const pedido = unPedido({ status: 'canceled' })

      expect(pedido.isCanceled).toBe(true)
      expect(pedido.statusLabel).toBe('Cancelado')
      expect(pedido.statusClass).toBe('status-canceled')
    })
  })
})
