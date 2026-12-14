// Compila una vista previa de un solo archivo HTML (para publicarla como artifact).
// Uso: npm run build:preview  →  dist-preview/index.html
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

export default defineConfig({
  plugins: [react(), viteSingleFile()],
  define: { 'import.meta.env.VITE_PREVIEW': JSON.stringify('1') },
  build: { outDir: 'dist-preview', assetsInlineLimit: 100000000 },
})
