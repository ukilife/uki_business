import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

const path = (p: string) => fileURLToPath(new URL(p, import.meta.url))

// The build is one self-contained index.html, so it runs from any static host,
// or by double-clicking the file, with no further network requests.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), viteSingleFile()],
  resolve: {
    alias: {
      '@': path('./src'),
      // jsPDF only needs these for HTML and SVG capture, which this app never uses.
      html2canvas: path('./src/lib/emptyModule.ts'),
      canvg: path('./src/lib/emptyModule.ts'),
      dompurify: path('./src/lib/emptyModule.ts'),
    },
  },
})
