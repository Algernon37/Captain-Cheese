import { createHash } from 'node:crypto'
import { readdirSync, readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react-swc'

// Short fingerprint of every hero photo, added to its address by the slider.
// It changes only when the photo itself changes, so visitors keep saved photos
// but always get a replaced one.
const heroDir = new URL('./public/images/hero/', import.meta.url)
const heroVersions = Object.fromEntries(
  readdirSync(heroDir)
    .filter((file) => file.endsWith('.webp'))
    .map((file) => [
      file,
      createHash('md5').update(readFileSync(new URL(file, heroDir))).digest('hex').slice(0, 8),
    ])
)

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  define: {
    'import.meta.env.HERO_VERSIONS': JSON.stringify(heroVersions),
  },
})
