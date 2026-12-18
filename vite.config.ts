import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  server: {
    //Temporary exposing all network interfaces for experimental purposes. Will specify ingress but for now to simplify containerization allowing everything 
    host: '0.0.0.0'
  },
  preview: {
    host: '0.0.0.0'
  },
  plugins: [
    tailwindcss(),
  ],
})