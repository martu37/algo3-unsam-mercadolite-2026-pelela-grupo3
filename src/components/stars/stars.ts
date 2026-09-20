export class Stars {
  rating: number = 0
  maxStar: number = 5
  mini: string = ''

  get roundedRating(): number {
    return Math.round(this.rating)
  }

  get stars(): string[] {
    return Array.from({ length: this.maxStar }, (_, index) => {
      return index < this.roundedRating ? '★' : '☆'
    })
  }
}
