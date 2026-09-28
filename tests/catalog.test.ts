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
  vi.spyOn(productService, 'getPage').mockResolvedValue({ products: [mouse, teclado], total: 20 })
  vi.spyOn(productService, 'getAll').mockResolvedValue([mouse, teclado])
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
  it('carga los productos y calcula las paginas', async () => {
    const vm = await catalogoCargado()

    expect(vm.loading).toBe(false)
    expect(vm.displayedProducts).toEqual([mouse, teclado])
    expect(vm.totalPages).toBe(3)
    expect(vm.pages.map((page) => page.numero)).toEqual([1, 2, 3])
  })

  it('si falla la carga muestra el error', async () => {
    vi.spyOn(productService, 'getPage').mockRejectedValue(new Error('Sin conexion'))
    vi.spyOn(console, 'error').mockImplementation(() => {})

    const vm = await catalogoCargado()

    expect(vm.hasError).toBe(true)
    expect(vm.isEmpty).toBe(false)
  })

  it('buscando filtra todos los productos y oculta la paginacion', async () => {
    const vm = await catalogoCargado()
    vm.searchTerm = 'tecl'

    expect(vm.displayedProducts).toEqual([teclado])
    expect(vm.showPagination).toBe(false)
  })

  it('una busqueda sin resultados deja el catalogo vacio', async () => {
    const vm = await catalogoCargado()
    vm.searchTerm = 'monitor'

    expect(vm.isEmpty).toBe(true)
  })

  describe('paginacion', () => {
    it('en la primera pagina no se puede retroceder', async () => {
      const vm = await catalogoCargado()

      await vm.previousPage()

      expect(vm.currentPage).toBe(0)
      expect(vm.isFirstPage.disabled).toBe(true)
      expect(vm.pages[0].activePage.paginationPageActive).toBe(true)
    })

    it('avanza hasta la ultima pagina y ahi se detiene', async () => {
      const vm = await catalogoCargado()

      await vm.nextPage()
      await vm.nextPage()
      await vm.nextPage()

      expect(vm.currentPage).toBe(2)
      expect(vm.isLastPage.disabled).toBe(true)
      expect(productService.getPage).toHaveBeenLastCalledWith(8, 16)
    })

    it('retrocede una pagina', async () => {
      const vm = await catalogoCargado()
      await vm.nextPage()

      await vm.previousPage()

      expect(vm.currentPage).toBe(0)
    })

    it('va directo a una pagina y no recarga si ya esta en ella', async () => {
      const vm = await catalogoCargado()

      await vm.goToPage(Object.assign(vm, { i: 1 }))
      expect(vm.currentPage).toBe(1)

      vi.mocked(productService.getPage).mockClear()
      await vm.goToPage(Object.assign(vm, { i: 1 }))
      expect(productService.getPage).not.toHaveBeenCalled()
    })
  })

  it('al elegir un producto navega a su detalle', () => {
    new Catalog().viewProduct({ product: teclado })

    expect(router.navigateTo).toHaveBeenCalledWith(`${PRODUCTS_PATH}/2`)
  })
})
