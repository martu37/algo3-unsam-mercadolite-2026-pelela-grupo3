import { router } from 'pelelajs'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { Product } from '../src/domain/product'
import { PRODUCTS_PATH } from '../src/navigation/paths'
import { Catalog } from '../src/pages/catalog/catalog'
import { productService } from '../src/services/product-service'
import { unProducto } from './builders'

vi.mock('pelelajs', () => ({ router: { navigateTo: vi.fn() } }))

const mouse: Product = unProducto({ id: 1, title: 'Mouse' })
const teclado: Product = unProducto({ id: 2, title: 'Teclado' })

beforeEach(() => {
  vi.spyOn(productService, 'search').mockResolvedValue([teclado])
})

afterEach(() => {
  vi.restoreAllMocks()
})

const catalogoCargado = async (): Promise<Catalog> => {
  const vm = new Catalog()
  await vm.initialize()
  return vm
}

describe('Catalog', () => {
  it('al inicializar termina de cargar sin buscar', async () => {
    const vm = await catalogoCargado()

    expect(vm.loading).toBe(false)
    expect(productService.search).not.toHaveBeenCalled()
  })

  it('sin buscar muestra los productos de la pagina actual y la paginacion', async () => {
    const vm = await catalogoCargado()
    vm.products = [mouse]

    expect(vm.displayedProducts).toEqual([mouse])
    expect(vm.showPagination).toBe(true)
  })

  it('si falla la busqueda muestra el error', async () => {
    vi.spyOn(productService, 'search').mockRejectedValue(new Error('Sin conexion'))
    vi.spyOn(console, 'error').mockImplementation(() => {})

    const vm = await catalogoCargado()
    vm.searchTerm = 'tecl'
    await vi.waitFor(() => expect(vm.loading).toBe(false))

    expect(vm.loading).toBe(false)
    expect(vm.hasError).toBe(true)
    expect(vm.isEmpty).toBe(false)
  })

  it('al cambiar el termino busca en la api y oculta la paginacion', async () => {
    const vm = await catalogoCargado()
    vm.searchTerm = 'tecl'
    await vi.waitFor(() => expect(vm.loading).toBe(false))

    expect(productService.search).toHaveBeenCalledWith('tecl')
    expect(vm.displayedProducts).toEqual([teclado])
    expect(vm.showPagination).toBe(false)
  })

  it('una busqueda sin resultados deja el catalogo vacio', async () => {
    vi.spyOn(productService, 'search').mockResolvedValue([])
    const vm = await catalogoCargado()
    vm.searchTerm = 'monitor'
    await vi.waitFor(() => expect(vm.loading).toBe(false))

    expect(vm.isEmpty).toBe(true)
  })

  it('ignora la respuesta de una busqueda que ya no es la actual', async () => {
    const vm = await catalogoCargado()
    vm.searchTerm = 'tecl'
    vm.searchTerm = ''
    await Promise.resolve()

    expect(vm.loading).toBe(false)
    expect(vm.searchedProducts).toEqual([])
    expect(vm.displayedProducts).toEqual(vm.products)
  })

  it('al elegir un producto navega a su detalle', () => {
    new Catalog().viewProduct({ product: teclado })

    expect(router.navigateTo).toHaveBeenCalledWith(`${PRODUCTS_PATH}/2`)
  })
})
