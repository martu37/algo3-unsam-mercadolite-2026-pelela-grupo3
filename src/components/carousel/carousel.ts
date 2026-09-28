type CarouselItem = {
  src: string
  activeClass: Record<string, boolean>
}

type ItemContext = Carousel & {
  i: number
}

export class Carousel {
  alt: string = ''
  selectedIndex = 0
  selectedImage = ''
  private currentImages: string[] = []

  get images(): string[] {
    return this.currentImages
  }

  set images(images: string[] | undefined) {
    this.currentImages = images ?? []
    this.selectedIndex = 0
    this.selectedImage = this.currentImages[0] ?? ''
  }

  get hasManyImages(): boolean {
    return this.images.length > 1
  }

  get items(): CarouselItem[] {
    return this.images.map((src, index) => ({
      src,
      activeClass: { 'carousel-item--active': this.selectedIndex === index },
    }))
  }

  select = (vm: ItemContext): void => {
    vm.selectedIndex = vm.i
    vm.selectedImage = vm.images[vm.i]
  }
}
