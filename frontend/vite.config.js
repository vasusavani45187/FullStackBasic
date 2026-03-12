import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
/* 
When we add proxy here, in App.jsx axios.get('/api/jokes'), http//localhost:3000 will not only append in
front of /api/jokes, the server will feel as if the request is coming from http//localhost:3000 itself.
That is, server will feel like the request is coming from the same origin as the server.
*/

export default defineConfig({
  server: {
    proxy: {
      '/api': 'http://localhost:3000',
    },
  },
  plugins: [react()],
})
