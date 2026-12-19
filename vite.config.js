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
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined
          if (id.includes('/three/')) return 'vendor-three'
          if (id.includes('/framer-motion/') || id.includes('/motion-dom/') || id.includes('/motion-utils/')) {
            return 'vendor-motion'
          }
          if (id.includes('/lucide-react/')) return 'vendor-icons'
          if (id.includes('/react/') || id.includes('/react-dom/') || id.includes('/scheduler/')) {
            return 'vendor-react'
          }
          return 'vendor-misc'
        },
      },
    },
  },
  server: {
    host: '0.0.0.0',
    port: 3001,
    strictPort: false,
  }
})
