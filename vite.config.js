import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function getLocalGalleryFiles() {
  const galleryDir = path.resolve(process.cwd(), 'public/assets/gallery')
  if (!fs.existsSync(galleryDir)) return []
  return fs
    .readdirSync(galleryDir)
    .map((file) => {
      const match = file.match(/^IMG(\d+)\.(jpe?g|png|webp)$/i)
      return match ? { file, num: Number(match[1]) } : null
    })
    .filter(Boolean)
    .sort((a, b) => a.num - b.num)
    .map(({ file }) => `assets/gallery/${file}`)
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  define: {
    __GALLERY_MANIFEST__: JSON.stringify(getLocalGalleryFiles()),
  },
  server: {
    host: '0.0.0.0',
    port: 3001,
    strictPort: false,
  }
})
