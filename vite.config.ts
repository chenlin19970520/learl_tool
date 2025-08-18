import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  
  // 配置别名
  resolve: {
    alias: {
      '@': '/src'
    }
  },

  // 配置端口号
  server: {
    host: '0.0.0.0',
    port: 8088
  }
})
