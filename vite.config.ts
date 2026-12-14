import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  // GitHub Pages serves this project from /swiftexpress/, not the domain root.
  // This ensures built JS, CSS and other assets use the correct URL prefix.
  base: '/swiftexpress/',
})
