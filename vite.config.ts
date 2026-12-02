import { fileURLToPath, URL } from 'node:url'

import react from '@vitejs/plugin-react'
import { defineConfig, normalizePath } from 'vite'

const srcDir = normalizePath(fileURLToPath(new URL('./src', import.meta.url)))
const stylesDir = `${srcDir}/assets/styles`

// https://vite.dev/config/
export default defineConfig({
  // Относительные пути в сборке: мини-приложение работает из корня домена и из подпапки.
  base: './',
  plugins: [react()],
  resolve: {
    alias: {
      '@': srcDir,
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        // Общие переменные и миксины доступны в каждом scss-файле без @use.
        additionalData: `
          @use "${stylesDir}/vars.scss" as *;
          @use "${stylesDir}/typography.scss" as *;
          @use "${stylesDir}/mixins.scss" as *;
        `,
      },
    },
  },
  server: {
    port: 3030,
  },
})
