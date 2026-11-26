import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/Week-05-Cartiva-Ecommerce/',
  plugins: [react()],
  server: { host: true }
})
