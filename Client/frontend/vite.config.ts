import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  
  // Build optimizations
  build: {
    // Enable minification
    minify: 'esbuild', // Use esbuild for faster builds
    
    // Target modern browsers for smaller bundles
    target: 'esnext',
    
    // Chunk splitting for better caching
    rollupOptions: {
      output: {
        manualChunks: {
          // Vendor chunk for third-party libraries
          vendor: ['react', 'react-dom', 'react-router-dom'],
          
          // UI chunk for UI libraries
          ui: ['@reduxjs/toolkit', 'react-redux'],
          
          // Utils chunk for utility libraries
          utils: ['axios'],
        },
      },
    },
    
    // Optimize bundle size
    chunkSizeWarningLimit: 1000,
    
    // Source maps for debugging in production
    sourcemap: false, // Set to true if you need source maps in production
  },
  
  // Development server optimizations
  server: {
    port: 5173,
    host: true, // Allow external connections
    
    // Enable HMR
    hmr: {
      overlay: true,
    },
  },
  
  // Dependency optimization
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-router-dom',
      'react-redux',
      '@reduxjs/toolkit',
      'axios',
    ],
  },
  
  // Path resolution
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      '@components': resolve(__dirname, 'src/components'),
      '@pages': resolve(__dirname, 'src/pages'),
      '@utils': resolve(__dirname, 'src/utils'),
      '@services': resolve(__dirname, 'src/services'),
      '@store': resolve(__dirname, 'src/store'),
      '@types': resolve(__dirname, 'src/types'),
      '@assets': resolve(__dirname, 'src/assets'),
    },
  },
  
  // Environment variables prefix
  envPrefix: 'VITE_',
})
