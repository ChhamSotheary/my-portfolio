import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// This site is deployed to GitHub Pages from the project-repo subpath
// https://chhamsotheary.github.io/my-portfolio/, so built assets must be
// referenced under /my-portfolio/ (not the domain root) or they 404.
const base = '/my-portfolio/'

// https://vite.dev/config/
export default defineConfig({
  base,
  plugins: [react()],
})
