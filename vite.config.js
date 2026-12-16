import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Asset base depends on the host:
// - GitHub Pages serves this repo from the /my-portfolio/ subpath
//   (GitHub Actions sets GITHUB_ACTIONS=true), so assets need that prefix.
// - Vercel (VERCEL=true) and local dev/preview serve from the domain
//   root '/', so a subpath base would 404 every asset there.
// Override explicitly with VITE_BASE_PATH when needed.
const base =
  process.env.VITE_BASE_PATH ??
  (process.env.VERCEL
    ? '/'
    : process.env.GITHUB_ACTIONS
      ? '/my-portfolio/'
      : '/')

// https://vite.dev/config/
export default defineConfig({
  base,
  plugins: [react()],
})
