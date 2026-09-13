import { HttpError } from './product-service'

export function handleError(error: unknown, vm: { errorMessage: string }): void {
  if (!(error instanceof HttpError) || !error.user) {
    console.error(error)
  }
  vm.errorMessage = (error as Error).message
  setTimeout(() => {
    vm.errorMessage = ''
  }, 5000)
}
