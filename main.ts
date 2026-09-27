import './styles.css'
import './src/styles/button.css'
import './src/styles/badges.css'
import { router } from 'pelelajs'
import { routes } from './routes'

import 'virtual:pelela-auto-register'

const root: HTMLElement = document.getElementById('app') ?? document.body
router.start(root, routes)
