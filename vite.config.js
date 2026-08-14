import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Base path for GitHub Pages project sites: https://<username>.github.io/<repo-name>/
// If deploying to a USER/ORG page (username.github.io) or a custom domain, set base to '/'.
export default defineConfig({
  plugins: [react()],
  base: '/vikram-ahir-portfolio/',
})
