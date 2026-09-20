export type ReviewJSON = {
  rating: number
  comment: string
  date: string
  reviewerName: string
  reviewerEmail: string
}

export class Review {
  constructor(
    public rating: number,
    public comment: string,
    public date: string,
    public reviewerName: string,
    public reviewerEmail: string,
  ) {}

  static fromJSON(json: ReviewJSON): Review {
    return new Review(json.rating, json.comment, json.date, json.reviewerName, json.reviewerEmail)
  }

  get reviewerInitial(): string {
    return this.reviewerName[0]
  }

  get formattedDate(): string {
    const dateISO = new Date(this.date)
    const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' }
    return Intl.DateTimeFormat('es-ES', options).format(dateISO)
  }
}
