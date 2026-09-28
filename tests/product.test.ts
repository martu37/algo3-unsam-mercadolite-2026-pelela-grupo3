import { describe, expect, it } from 'vitest'
import { Product, type ProductJSON } from '../src/domain/product'
import { unProducto } from './builders'

describe('Product', () => {
  it('se construye desde el JSON de la API con sus reviews', () => {
    const json = {
      id: 7,
      title: 'Teclado',
      category: 'electronics',
      price: 250,
      rating: 4.7,
      stock: 15,
      images: ['teclado.jpg'],
      minimumOrderQuantity: 2,
      sku: 'SKU-123',
      reviews: [
        {
          rating: 5,
          comment: 'Muy bueno',
          date: '2024-05-23T08:56:21.618Z',
          reviewerName: 'Ana',
          reviewerEmail: 'ana@mail.com',
        },
      ],
    } as unknown as ProductJSON

    const producto = Product.fromJSON(json)

    expect(producto.title).toBe('Teclado')
    expect(producto.minimumOrderQuantity).toBe(2)
    expect(producto.sku).toBe('SKU-123')
    expect(producto.reviews[0].reviewerName).toBe('Ana')
    expect(producto.reviewsLen).toBe('1 reseñas')
  })

  describe('mainImage', () => {
    it('es la primera imagen', () => {
      expect(unProducto({ images: ['a.jpg', 'b.jpg'] }).mainImage).toBe('a.jpg')
    })

    it('es vacia si no hay imagenes', () => {
      expect(unProducto({ images: [] }).mainImage).toBe('')
    })
  })

  it('formatea el precio con dos decimales y coma', () => {
    expect(unProducto({ price: 1234.5 }).formattedPrice).toBe('$1234,50')
  })

  it.each([
    [4.44, 4.4],
    [4.45, 4.5],
    [3, 3],
  ])('redondea el rating %s a un decimal', (rating, esperado) => {
    expect(unProducto({ rating }).formattedRating).toBe(esperado)
  })

  describe('descuento', () => {
    it('calcula el precio anterior al descuento', () => {
      const producto = unProducto({ price: 90, discountPercentage: 10 })

      expect(producto.formattedDiscountPercentage).toBe('10%')
      expect(producto.formattedOldPrice).toBe(100)
    })

    it('sin descuento no hay precio anterior', () => {
      const producto = unProducto({ discountPercentage: undefined })

      expect(producto.formattedDiscountPercentage).toBe('0%')
      expect(producto.oldPrice).toBe(0)
    })
  })
})
