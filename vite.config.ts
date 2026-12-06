import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// El base debe coincidir con el nombre exacto del repositorio de GitHub Pages.
export default defineConfig({
  base: '/ProwLab/',
  plugins: [react(), tailwindcss()],
})
