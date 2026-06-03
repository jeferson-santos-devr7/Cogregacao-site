import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Limpa a pasta de build antes de gerar os novos arquivos
    emptyOutDir: true,
    // Evita que avisos estritos de tamanho de arquivo ou logs travem a Vercel
    chunkSizeWarningLimit: 2000,
  }
})