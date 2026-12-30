import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'fs'
import { join } from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'github-pages-files',
      closeBundle() {
        // Copy CNAME file to dist for GitHub Pages
        try {
          copyFileSync('CNAME', join('dist', 'CNAME'))
        } catch (err) {
          // CNAME might not exist, that's okay
        }
        // GitHub Pages serves 404.html for unknown paths, so direct links to /products/... open the app
        copyFileSync(join('dist', 'index.html'), join('dist', '404.html'))
        // A real file for each page, so shared links answer 200 rather than 404
        const ids = (file) => JSON.parse(readFileSync(file, 'utf8')).map((item) => item.id)
        const routes = [
          'about',
          'contact',
          'products',
          'designers',
          ...ids('src/data/products.json').map((id) => `products/${id}`),
          ...ids('src/data/designers.json').map((id) => `designers/${id}`),
        ]
        for (const route of routes) {
          mkdirSync(join('dist', route), { recursive: true })
          copyFileSync(join('dist', 'index.html'), join('dist', route, 'index.html'))
        }
        // Create .nojekyll file to ensure GitHub Pages serves files correctly
        writeFileSync(join('dist', '.nojekyll'), '')
      }
    }
  ],
  base: '/',
})

