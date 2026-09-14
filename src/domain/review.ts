export class Review {
  constructor(
    public rating: number,
    public comment: string,
    public date: string,
    public reviewerName: string,
    public reviewerEmail: string,
  ) {}

  get reviewerInitial(): string {
    return this.reviewerName[0]
  }
}
