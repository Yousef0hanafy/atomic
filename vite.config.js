import { resolve } from 'path'
import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'about.html'),
        centers: resolve(__dirname, 'centers.html'),
        services: resolve(__dirname, 'services.html'),
        research: resolve(__dirname, 'research.html'),
        training: resolve(__dirname, 'training.html'),
        contact: resolve(__dirname, 'contact.html'),
      },
    },
  },
})
