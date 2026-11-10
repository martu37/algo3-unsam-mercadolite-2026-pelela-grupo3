import { defineConfig } from 'vite'
import { pelelajsPlugin } from 'vite-plugin-pelelajs'

export default defineConfig({
  server: { port: 5174 },
  plugins: [pelelajsPlugin()],
})
