import { router } from 'pelelajs'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { OrderDelivery } from '../src/components/order-delivery/order-delivery'
import type { Delivery } from '../src/domain/delivery'
import { CATALOG_PAGE, MY_ORDERS_PAGE } from '../src/navigation/page-name'
import { CATALOG_PATH, MY_ORDERS_PATH } from '../src/navigation/paths'
import { Login } from '../src/pages/login/login'
import { MakeOrder } from '../src/pages/make-order/make-order'
import { MyOrders } from '../src/pages/my-orders/my-orders'
import { orderService } from '../src/services/order-service'
import { unPedido, unProducto } from './builders'

vi.mock('pelelajs', () => ({
  router: {
    navigateTo: vi.fn(),
    urlParameters: vi.fn(() => ({})),
    searchParameters: vi.fn(() => ({})),
  },
}))

const enLaUrl = (id: string, mode?: string): void => {
  vi.mocked(router.urlParameters).mockReturnValue({ id })
  vi.mocked(router.searchParameters).mockReturnValue(mode ? { mode } : {})
}

beforeEach(() => {
  vi.clearAllMocks()
})

describe('Login', () => {
  beforeEach(() => {
    vi.stubGlobal('localStorage', { setItem: vi.fn() })
  })

  it('con nombre vacio muestra el error y no navega', () => {
    const login = new Login()
    login.newUserName = '   '

    login.loginUser()

    expect(login.showError).toBe(true)
    expect(login.inputClass).toEqual({ 'field-input-error': true })
    expect(router.navigateTo).not.toHaveBeenCalled()
  })

  it('con nombre guarda el usuario y va al catalogo', () => {
    const login = new Login()
    login.newUserName = ' Ana '

    login.loginUser()

    expect(login.showError).toBe(false)
    expect(localStorage.setItem).toHaveBeenCalledWith('userName', 'Ana')
    expect(router.navigateTo).toHaveBeenCalledWith(CATALOG_PATH)
  })
})

describe('MyOrders', () => {
  const misPedidos = (): MyOrders => {
    const vm = new MyOrders()
    vm.orders = [
      unPedido({ product: unProducto({ title: 'Mouse' }) }),
      unPedido({ product: unProducto({ title: 'Teclado' }) }),
    ]
    return vm
  }

  it('sin pedidos esta vacio', () => {
    const vm = new MyOrders()
    vm.initialize()

    expect(vm.pageName).toBe(MY_ORDERS_PAGE)
    expect(vm.isEmpty).toBe(true)
  })

  it('busca por titulo sin importar mayusculas', () => {
    const vm = misPedidos()
    vm.searchTerm = 'MOU'

    expect(vm.searchedOrders.map((each) => each.product.title)).toEqual(['Mouse'])
    expect(vm.ordersCount).toBe('1 pedido')
  })

  it('avisa cuando la busqueda no encuentra nada', () => {
    const vm = misPedidos()
    vm.searchTerm = 'monitor'

    expect(vm.noMatchesFound).toBe(true)
    expect(vm.ordersCount).toBe('0 pedidos')
  })

  it('vuelve al catalogo', () => {
    new MyOrders().goToCatalog()

    expect(router.navigateTo).toHaveBeenCalledWith(CATALOG_PATH)
  })
})

describe('MakeOrder', () => {
  it('un pedido nuevo se arma desde el catalogo', () => {
    const pedido = unPedido()
    orderService.createDraft(pedido)
    enLaUrl(pedido.id as string)

    const vm = new MakeOrder()
    vm.initialize()

    expect(vm.order).toBe(pedido)
    expect(vm.pageName).toBe(CATALOG_PAGE)
  })

  it('un pedido existente se ve desde mis pedidos', async () => {
    enLaUrl('cualquiera', 'readonly')

    const vm = new MakeOrder()
    await vm.initialize()

    expect(vm.pageName).toBe(MY_ORDERS_PAGE)
  })
})

describe('OrderDelivery', () => {
  const entregaDe = (datos: Partial<Delivery> = {}): OrderDelivery => {
    const pedido = unPedido()
    orderService.createDraft(pedido)
    Object.assign(pedido.deliveryData, {
      userName: 'Ana',
      userEmail: 'ana@mail.com',
      userPhone: '1122334455',
      userCity: 'CABA',
      userAddress: 'Calle 123',
      ...datos,
    })
    enLaUrl(pedido.id as string)
    const vm = new OrderDelivery()
    vm.initialize()
    return vm
  }

  it('con datos completos confirma el pedido', () => {
    const vm = entregaDe()

    vm.confirmOrder()

    expect(vm.showError).toBe(false)
    expect(orderService.allOrders()).toContain(vm.order)
    expect(router.navigateTo).toHaveBeenCalledWith(MY_ORDERS_PATH)
  })

  it('con email invalido marca el campo y no confirma', () => {
    const vm = entregaDe({ userEmail: 'ana@mail' })

    vm.confirmOrder()

    expect(vm.showEmailError).toBe(true)
    expect(vm.emailInputClass['field-input-error']).toBe(true)
    expect(router.navigateTo).not.toHaveBeenCalled()
  })

  it('con campos vacios no confirma', () => {
    const vm = entregaDe({ userAddress: ' ' })

    vm.confirmOrder()

    expect(vm.showEmailError).toBe(false)
    expect(vm.showError).toBe(true)
    expect(router.navigateTo).not.toHaveBeenCalled()
  })

  it('en modo solo lectura no se puede editar y se vuelve a mis pedidos', () => {
    enLaUrl('cualquiera', 'readonly')
    const vm = new OrderDelivery()
    vm.initialize()

    expect(vm.isEditable).toBe(false)
    expect(vm.inputClass['input-readonly']).toBe(true)
    expect(vm.hasEmptyFields()).toBe(true)

    vm.goBack()
    expect(router.navigateTo).toHaveBeenCalledWith(MY_ORDERS_PATH)
  })

  it('cancelar vuelve al catalogo', () => {
    new OrderDelivery().cancel()

    expect(router.navigateTo).toHaveBeenCalledWith(CATALOG_PATH)
  })
})
