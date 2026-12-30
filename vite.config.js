import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { writePages } from './build/pages.js'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd())

  return {
    plugins: [
      react(),
      {
        name: 'github-pages-files',
        closeBundle() {
          writePages(env)
        },
      },
    ],
    base: '/',
  }
})
