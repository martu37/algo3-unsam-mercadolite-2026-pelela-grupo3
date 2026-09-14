import type { Product } from '../../domain/product'

export class Card {
  product: Product | null = null
  screen: string = 'catalog'

  get screenClass(): string {
    return '.card.card-' + this.screen
  }
}
