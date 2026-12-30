import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

function resolveBase() {
  const repo = process.env.GITHUB_REPOSITORY?.split('/')[1]
  if (!repo || repo.toLowerCase().endsWith('.github.io')) {
    return '/'
  }
  return `/${repo}/`
}

export default defineConfig({
  base: resolveBase(),
  plugins: [react(), tailwindcss()],
})
