import { userService } from '../services/user-service'

const DODINO_PAGE = '/dodino.html'

let dodinoVirusActive = false

export const isDodino = (): boolean => userService.userName.toLowerCase() === 'dodino'

export function activateDodinoVirus(): void {
  if (dodinoVirusActive) return
  dodinoVirusActive = true
  document.addEventListener('click', (event) => {
    const isDodinoLink = (event.target as Element).closest(`a[href="${DODINO_PAGE}"]`)
    if (isDodino() && !isDodinoLink) {
      window.open(DODINO_PAGE, '_blank')
    }
  })
}
