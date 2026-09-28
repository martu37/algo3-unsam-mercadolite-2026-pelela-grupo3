export class SearchBar {
  text: string = ''
  searchTerm: string = ''

  handleSubmit(_viewModel: SearchBar, event: Event): void {
    event.preventDefault()
    this.searchTerm = this.text.trim()
  }
}
