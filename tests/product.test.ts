import { describe, expect, it } from 'vitest'
import { Product } from '../src/domain/product'

type CamposEditables = Partial<
  Pick<Product, 'id' | 'title' | 'category' | 'price' | 'rating' | 'stock' | 'images' | 'reviews'>
>

const unProducto = (campos: CamposEditables = {}): Product =>
  Object.assign(
    new Product(1, 'Mouse inalámbrico', 'electronics', 100, 4.5, 10, ['mouse.jpg']),
    campos,
  )

describe('Product', () => {
  describe('mainImage', () => {
    it('devuelve la primera imagen cuando hay varias', () => {
      expect(unProducto({ images: ['a.jpg', 'b.jpg', 'c.jpg'] }).mainImage).toBe('a.jpg')
    })

    it('devuelve la única imagen cuando hay una sola', () => {
      expect(unProducto({ images: ['a.jpg'] }).mainImage).toBe('a.jpg')
    })
  })

  describe('formattedPrice', () => {
    it('redondea 2.005 para abajo', () => {
      expect(unProducto({ price: 2.005 }).formattedPrice).toBe('$2,00')
    })

    it('falla si el precio llega en null', () => {
      const producto = unProducto()
      ;(producto as unknown as { price: unknown }).price = null
      expect(() => producto.formattedPrice).toThrow(TypeError)
    })
  })

  describe('formattedRating', () => {
    it.each([
      ['trunca para abajo', 4.44, 4.4],
      ['redondea el .5 para arriba', 4.45, 4.5],
      ['redondea 4.35 a 4.4', 4.35, 4.4],
      ['deja un entero', 3, 3],
      ['deja el cero', 0, 0],
      ['deja un rating de un decimal', 2.5, 2.5],
      ['redondea 4.05 a 4.1', 4.05, 4.1],
    ])('%s', (_caso, rating, esperado) => {
      expect(unProducto({ rating }).formattedRating).toBe(esperado)
    })

    it('no acota el rating al rango 0..5', () => {
      expect(unProducto({ rating: 7 }).formattedRating).toBe(7)
    })
  })

  describe('constructor', () => {
    it('asigna cada parametro al campo que corresponde', () => {
      const producto = new Product(
        7,
        'Teclado mecánico',
        'electronics',
        250.5,
        4.7,
        15,
        ['teclado.jpg'],
        2,
        'Switches azules',
        10,
        'SKU-123',
        'Llega en 3 días',
        'In Stock',
        'Devolución en 30 días',
        'thumb.jpg',
      )

      expect(producto.id).toBe(7)
      expect(producto.title).toBe('Teclado mecánico')
      expect(producto.category).toBe('electronics')
      expect(producto.price).toBe(250.5)
      expect(producto.rating).toBe(4.7)
      expect(producto.stock).toBe(15)
      expect(producto.images).toEqual(['teclado.jpg'])
      expect(producto.minimumOrderQuantity).toBe(2)
      expect(producto.description).toBe('Switches azules')
      expect(producto.discountPercentage).toBe(10)
      expect(producto.sku).toBe('SKU-123')
      expect(producto.shippingInformation).toBe('Llega en 3 días')
      expect(producto.availabilityStatus).toBe('In Stock')
      expect(producto.returnPolicy).toBe('Devolución en 30 días')
      expect(producto.thumbnail).toBe('thumb.jpg')
    })

    it('deja en undefined los campos opcionales que no se pasan', () => {
      const producto = new Product(1, 'Mouse', 'electronics', 100, 4.5, 10)

      expect(producto.minimumOrderQuantity).toBeUndefined()
      expect(producto.description).toBeUndefined()
      expect(producto.discountPercentage).toBeUndefined()
      expect(producto.sku).toBeUndefined()
      expect(producto.thumbnail).toBeUndefined()
    })
  })
})
