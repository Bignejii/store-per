// API Configuration
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  TIMEOUT: 10000,
  RETRY_ATTEMPTS: 3,
} as const;

// Application Constants
export const APP_CONFIG = {
  NAME: import.meta.env.VITE_APP_NAME || 'Fragrance Store',
  DEBUG: import.meta.env.VITE_DEBUG === 'true',
  VERSION: '1.0.0',
} as const;

// UI Constants
export const UI_CONFIG = {
  CAROUSEL: {
    AUTO_SCROLL_INTERVAL: 3000,
    SALE_SCROLL_INTERVAL: 4000,
    DEFAULT_SLIDE_WIDTH: 300,
    MOBILE_BREAKPOINT: 768,
  },
  PAGINATION: {
    DEFAULT_PAGE_SIZE: 12,
    MAX_PAGE_SIZE: 50,
  },
  DEBOUNCE_DELAY: 300,
} as const;

// Route Constants
export const ROUTES = {
  HOME: '/',
  PRODUCTS: '/products',
  PRODUCT_DETAIL: '/product/:id',
  CART: '/cart',
  ORDER_SUCCESS: '/order-success',
  ADMIN: {
    LOGIN: '/admin/login',
    DASHBOARD: '/admin/dashboard',
    PRODUCTS: '/admin/products',
    PRODUCTS_NEW: '/admin/products/new',
    PRODUCTS_EDIT: '/admin/products/edit/:id',
    ORDERS: '/admin/orders',
  },
} as const;

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  SERVER_ERROR: 'Server error. Please try again later.',
  UNAUTHORIZED: 'You are not authorized to access this resource.',
  NOT_FOUND: 'The requested resource was not found.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  GENERIC_ERROR: 'Something went wrong. Please try again.',
} as const;

// Success Messages
export const SUCCESS_MESSAGES = {
  PRODUCT_ADDED: 'Product added successfully!',
  PRODUCT_UPDATED: 'Product updated successfully!',
  PRODUCT_DELETED: 'Product deleted successfully!',
  ORDER_PLACED: 'Order placed successfully!',
  CART_UPDATED: 'Cart updated successfully!',
} as const;