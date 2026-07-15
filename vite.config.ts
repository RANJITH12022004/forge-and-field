import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages project site needs a base path; Vercel uses root.
const base = process.env.GITHUB_PAGES === 'true' ? '/forge-and-field/' : '/'

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
})
