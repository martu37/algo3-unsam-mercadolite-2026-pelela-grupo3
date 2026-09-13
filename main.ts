import './styles.css'
import './docs/maquetacion/badges.css'
import './docs/maquetacion/button.css'
import './docs/maquetacion/header.css'
import './docs/maquetacion/order-summary.css'
import { router } from 'pelelajs'
import { routes } from './routes'

import 'virtual:pelela-auto-register'

const root: HTMLElement = document.getElementById('app') ?? document.body
router.start(root, routes)
