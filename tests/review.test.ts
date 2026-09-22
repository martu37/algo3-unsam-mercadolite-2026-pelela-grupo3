import { describe, expect, it } from 'vitest'
import { Review } from '../src/domain/review'

describe('Review', () => {
  describe('constructor', () => {
    it('asigna cada parámetro posicional al campo que corresponde', () => {
      const review = new Review(
        4,
        'Llegó rápido',
        '2024-05-23T08:56:21.618Z',
        'Ana Pérez',
        'ana@mail.com',
      )

      expect(review.rating).toBe(4)
      expect(review.comment).toBe('Llegó rápido')
      expect(review.date).toBe('2024-05-23T08:56:21.618Z')
      expect(review.reviewerName).toBe('Ana Pérez')
      expect(review.reviewerEmail).toBe('ana@mail.com')
    })
  })
})
