export class UserError extends Error {}

export function handleError(error: unknown, vm: { errorMessage: string }): void {
  if (!(error instanceof UserError)) {
    console.error(error)
  }
  vm.errorMessage = (error as Error).message
  setTimeout(() => {
    vm.errorMessage = ''
  }, 5000)
}
