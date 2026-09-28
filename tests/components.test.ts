import { router } from 'pelelajs'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { Card } from '../src/components/card/card'
import { Carousel } from '../src/components/carousel/carousel'
import { Menu } from '../src/components/menu/menu'
import { ReviewsSection } from '../src/components/reviews/review-section'
import { SearchBar } from '../src/components/search-bar/search-bar'
import { Stars } from '../src/components/stars/stars'
import { CATALOG_PAGE, MY_ORDERS_PAGE } from '../src/navigation/page-name'
import { CATALOG_PATH, MAKE_ORDER_PATH, MY_ORDERS_PATH } from '../src/navigation/paths'
import { unPedido } from './builders'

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

  it('sin pedido no navega ni cancela', () => {
    const card = new Card()

    card.viewDetail()
    card.cancelOrder()

    expect(router.navigateTo).not.toHaveBeenCalled()
  })

  it('cancela su pedido', () => {
    const card = new Card()
    card.order = unPedido()

    card.cancelOrder()

    expect(router.navigateTo).toHaveBeenCalledWith(MY_ORDERS_PATH)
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
