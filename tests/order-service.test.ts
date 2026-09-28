import { describe, expect, it, vi } from 'vitest'
import { orderService } from '../src/services/order-service'
import { unPedido } from './builders'

vi.mock('pelelajs', () => ({ router: { navigateTo: vi.fn() } }))

describe('OrderService', () => {
  it('un borrador recibe un id nuevo y se encuentra, pero no aparece entre los pedidos', () => {
    const borrador = unPedido({ id: 'viejo' })

    orderService.createDraft(borrador)

    expect(borrador.id).not.toBe('viejo')
    expect(orderService.findOrder(borrador.id as string)).toBe(borrador)
    expect(orderService.allOrders()).not.toContain(borrador)
  })

  it('al confirmar un borrador pasa a ser un pedido', () => {
    const borrador = unPedido()
    orderService.createDraft(borrador)

    orderService.confirm(borrador)

    expect(orderService.allOrders()).toContain(borrador)
    expect(orderService.findOrder(borrador.id as string)).toBe(borrador)
  })

  it('cancelar marca el pedido como cancelado', () => {
    const pedido = unPedido({ id: 'a-cancelar' })
    orderService.add(pedido)

    orderService.cancel(pedido)

    expect(pedido.isCanceled).toBe(true)
  })

  it('no encuentra un id inexistente', () => {
    expect(orderService.findOrder('no-existe')).toBeNull()
  })
})
