import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// GitHub Pages serves this project repo from /my-portfolio/, while other
// hosts (e.g. Vercel/local preview) serve it from the domain root.
// GitHub Actions sets GITHUB_ACTIONS=true, so production Pages builds get
// the subpath base and every other build keeps '/'. Override explicitly
// with VITE_BASE_PATH when needed.
const base =
  process.env.VITE_BASE_PATH ??
  (process.env.GITHUB_ACTIONS ? '/my-portfolio/' : '/')

// https://vite.dev/config/
export default defineConfig({
  base,
  plugins: [react()],
})
