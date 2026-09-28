import { describe, expect, it } from 'vitest'
import { Review } from '../src/domain/review'

describe('Review', () => {
  const review = new Review(4, 'Llego rapido', '2024-05-23T08:56:21.618Z', 'Ana Perez', 'a@a.com')

  it('toma la inicial del nombre de quien opina', () => {
    expect(review.reviewerInitial).toBe('A')
  })

  it('formatea la fecha en castellano', () => {
    expect(review.formattedDate).toBe('23 may 2024')
  })
})
