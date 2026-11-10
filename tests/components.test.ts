import { router } from 'pelelajs'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Card } from '../src/components/card/card'
import { Carousel } from '../src/components/carousel/carousel'
import { Menu } from '../src/components/menu/menu'
import { Pagination } from '../src/components/pagination/pagination'
import { ReviewsSection } from '../src/components/reviews/review-section'
import { SearchBar } from '../src/components/search-bar/search-bar'
import { Stars } from '../src/components/stars/stars'
import { CATALOG_PAGE, MY_ORDERS_PAGE } from '../src/navigation/page-name'
import { CATALOG_PATH, MAKE_ORDER_PATH, MY_ORDERS_PATH } from '../src/navigation/paths'
import { UserError } from '../src/services/error-handler'
import { orderService } from '../src/services/order-service'
import { productService } from '../src/services/product-service'
import { unPedido, unProducto } from './builders'

vi.mock('pelelajs', () => ({ router: { navigateTo: vi.fn() } }))

beforeEach(() => {
  vi.clearAllMocks()
})

describe('Card', () => {
  it('arma la clase segun la pantalla', () => {
    const card = new Card()
    card.screen = 'card-my-orders'

    expect(card.screenClass).toBe('card card-my-orders')
  })

  it('oculta el boton cancelar si el pedido ya esta cancelado', () => {
    const card = new Card()
    card.showActions = true

    card.order = unPedido({ status: 'pending' })
    expect(card.showCancel).toBe(true)

    card.order = unPedido({ status: 'canceled' })
    expect(card.showCancel).toBe(false)
  })

  it('ve el detalle del pedido en modo solo lectura', () => {
    const card = new Card()
    card.order = unPedido({ id: 'abc' })

    card.viewDetail()

    expect(router.navigateTo).toHaveBeenCalledWith(`${MAKE_ORDER_PATH}/abc?mode=readonly`)
  })

  it('sin pedido no navega ni cancela', async () => {
    const card = new Card()

    card.viewDetail()
    await card.cancelOrder()

    expect(router.navigateTo).not.toHaveBeenCalled()
  })

  it('cancela su pedido y vuelve a mis pedidos', async () => {
    vi.spyOn(orderService, 'cancel').mockResolvedValue()
    const card = new Card()
    card.order = unPedido()

    await card.cancelOrder()

    expect(orderService.cancel).toHaveBeenCalledWith(card.order)
    expect(router.navigateTo).toHaveBeenCalledWith(MY_ORDERS_PATH)
  })

  it('si la cancelación falla, muestra el error y no navega', async () => {
    vi.spyOn(orderService, 'cancel').mockRejectedValue(new UserError('No se pudo cancelar'))
    const card = new Card()
    card.order = unPedido()

    await card.cancelOrder()

    expect(card.errorMessage).toBe('No se pudo cancelar')
    expect(router.navigateTo).not.toHaveBeenCalled()
  })
})

describe('Menu', () => {
  it('resalta solo la seccion actual', () => {
    const menu = new Menu()

    menu.pageName = CATALOG_PAGE
    expect([menu.catalogClass, menu.myOrdersClass]).toEqual(['nav-current', ''])

    menu.pageName = MY_ORDERS_PAGE
    expect([menu.catalogClass, menu.myOrdersClass]).toEqual(['', 'nav-current'])
  })

  it('navega a cada seccion', () => {
    const menu = new Menu()

    menu.goToCatalog()
    menu.goToMyOrders()

    expect(router.navigateTo).toHaveBeenNthCalledWith(1, CATALOG_PATH)
    expect(router.navigateTo).toHaveBeenNthCalledWith(2, MY_ORDERS_PATH)
  })
})

describe('SearchBar', () => {
  it('al buscar publica el texto sin espacios y evita el submit', () => {
    const searchBar = new SearchBar()
    const evento = { preventDefault: vi.fn() } as unknown as Event
    searchBar.text = '  mouse  '

    searchBar.handleSubmit(searchBar, evento)

    expect(searchBar.searchTerm).toBe('mouse')
    expect(evento.preventDefault).toHaveBeenCalled()
  })
})

describe('Stars', () => {
  it('pinta tantas estrellas llenas como el rating redondeado', () => {
    const stars = new Stars()
    stars.rating = 3.6

    expect(stars.stars.join('')).toBe('★★★★☆')
  })
})

describe('ReviewsSection', () => {
  it('cuenta las resenas', () => {
    const seccion = new ReviewsSection()

    expect(seccion.totalReviews).toBe('0 reseñas')
  })
})

describe('Carousel', () => {
  it('al recibir imagenes muestra la primera y reinicia la seleccion', () => {
    const carousel = new Carousel()
    carousel.selectedIndex = 2

    carousel.images = ['a.jpg', 'b.jpg']

    expect(carousel.selectedImage).toBe('a.jpg')
    expect(carousel.items[0].activeClass['carousel-item--active']).toBe(true)
  })

  it('al elegir una miniatura pasa a ser la principal', () => {
    const carousel = new Carousel()
    carousel.images = ['a.jpg', 'b.jpg']

    carousel.select(Object.assign(carousel, { i: 1 }))

    expect(carousel.selectedImage).toBe('b.jpg')
    expect(carousel.items[1].activeClass['carousel-item--active']).toBe(true)
  })

  it('con una sola imagen o ninguna no muestra miniaturas', () => {
    const carousel = new Carousel()

    carousel.images = undefined
    expect(carousel.selectedImage).toBe('')

    carousel.images = ['a.jpg']
    expect(carousel.hasManyImages).toBe(false)
  })
})

describe('Pagination', () => {
  const mouse = unProducto({ id: 1, title: 'Mouse' })
  const teclado = unProducto({ id: 2, title: 'Teclado' })

  beforeEach(() => {
    vi.spyOn(productService, 'getPage').mockResolvedValue({ products: [mouse, teclado], total: 20 })
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  const paginacionCargada = async (): Promise<Pagination> => {
    const pagination = new Pagination()
    await pagination.initialize()
    return pagination
  }

  it('carga la primera pagina y calcula las paginas', async () => {
    const pagination = await paginacionCargada()

    expect(pagination.products).toEqual([mouse, teclado])
    expect(pagination.totalPages).toBe(3)
    expect(pagination.pages.map((page) => page.numero)).toEqual([1, 2, 3])
    expect(productService.getPage).toHaveBeenCalledWith(8, 0)
  })

  it('en la primera pagina no se puede retroceder', async () => {
    const pagination = await paginacionCargada()

    await pagination.previousPage()

    expect(pagination.currentPage).toBe(0)
    expect(pagination.isFirstPage.disabled).toBe(true)
    expect(pagination.pages[0].activePage.paginationPageActive).toBe(true)
  })

  it('avanza hasta la ultima pagina y ahi se detiene', async () => {
    const pagination = await paginacionCargada()

    await pagination.nextPage()
    await pagination.nextPage()
    await pagination.nextPage()

    expect(pagination.currentPage).toBe(2)
    expect(pagination.isLastPage.disabled).toBe(true)
    expect(productService.getPage).toHaveBeenLastCalledWith(8, 16)
  })

  it('retrocede una pagina', async () => {
    const pagination = await paginacionCargada()
    await pagination.nextPage()

    await pagination.previousPage()

    expect(pagination.currentPage).toBe(0)
  })

  it('va directo a una pagina y no recarga si ya esta en ella', async () => {
    const pagination = await paginacionCargada()

    await pagination.goToPage(Object.assign(pagination, { i: 1 }))
    expect(pagination.currentPage).toBe(1)

    vi.mocked(productService.getPage).mockClear()
    await pagination.goToPage(Object.assign(pagination, { i: 1 }))
    expect(productService.getPage).not.toHaveBeenCalled()
  })

  it('muestra las paginas de a bloques de cinco con puntos suspensivos', async () => {
    vi.mocked(productService.getPage).mockResolvedValue({ products: [mouse], total: 96 })
    const pagination = await paginacionCargada()

    expect(pagination.totalPages).toBe(12)
    expect(pagination.pages.map((page) => page.numero)).toEqual([1, 2, 3, 4, 5])
    expect(pagination.hasMorePages).toBe(true)

    await pagination.goToPage(Object.assign(pagination, { i: 4 }))
    await pagination.nextPage()
    expect(pagination.currentPage).toBe(5)
    expect(pagination.pages.map((page) => page.numero)).toEqual([6, 7, 8, 9, 10])
    expect(pagination.pages[0].activePage.paginationPageActive).toBe(true)

    await pagination.goToPage(Object.assign(pagination, { i: 2 }))
    expect(pagination.currentPage).toBe(7)
    expect(productService.getPage).toHaveBeenLastCalledWith(8, 56)

    await pagination.goToPage(Object.assign(pagination, { i: 4 }))
    await pagination.nextPage()
    expect(pagination.pages.map((page) => page.numero)).toEqual([11, 12])
    expect(pagination.hasMorePages).toBe(false)
  })
})
