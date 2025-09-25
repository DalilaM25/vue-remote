import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import federation from '@originjs/vite-plugin-federation'

export default defineConfig({
  plugins: [
    vue(),
    federation({
      name: 'vue_remote', // изменили имя
      filename: 'remoteEntry.js',
      exposes: { // правильно для remote
        './App': './src/App.vue',
      },
      shared: ['vue']
    })
  ],
  server: {
    port: 5001,
    cors: true // важно для кросс-доменных запросов
  },
  build: {
    target: 'esnext',
    assetsDir: 'assets', // убедитесь, что assets правильно настроены
      rollupOptions: {
      entryFileNames: '[name].js',
      chunkFileNames: '[name].js'
    }
  }
})