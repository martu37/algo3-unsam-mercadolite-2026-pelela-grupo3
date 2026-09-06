import type { RouteDefinition } from 'pelelajs'
import { Login } from './src/login'

export const routes: RouteDefinition[] = [
  { path: '/', component: Login },
  { path: '*', component: Login },
]
