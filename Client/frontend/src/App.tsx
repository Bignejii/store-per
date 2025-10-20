import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AdminProvider } from './contexts/AdminContext'
import ProtectedRoute from './components/ProtectedRoute'
import ErrorBoundary from './components/ErrorBoundary'
import { LazyWrapper } from './utils/lazyLoading'

// Components
import Navbar from './components/Navbar'

// Pages - Keep existing imports for admin pages (not lazy loaded)
import AdminLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'
import AdminProducts from './pages/AdminProducts'
import AdminProductForm from './pages/AdminProductForm'
import AdminOrders from './pages/AdminOrders'

// Lazy loaded pages
import { Home, Cart, Products, SingleProduct, OrderSuccess } from './utils/lazyLoading'
import { PageLoading } from './components/Loading'

import './App.css'

function App() {
  return (
    <ErrorBoundary>
      <AdminProvider>
        <Router>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={
                  <LazyWrapper fallback={PageLoading}>
                    <Home />
                  </LazyWrapper>
                } />
                <Route path="/products" element={
                  <LazyWrapper fallback={PageLoading}>
                    <Products />
                  </LazyWrapper>
                } />
                <Route path="/product/:id" element={
                  <LazyWrapper fallback={PageLoading}>
                    <SingleProduct />
                  </LazyWrapper>
                } />
                <Route path="/cart" element={
                  <LazyWrapper fallback={PageLoading}>
                    <Cart />
                  </LazyWrapper>
                } />
                <Route path="/order-success" element={
                  <LazyWrapper fallback={PageLoading}>
                    <OrderSuccess />
                  </LazyWrapper>
                } />
                
                {/* Admin Routes - Not lazy loaded for faster admin access */}
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route 
                  path="/admin/dashboard" 
                  element={
                    <ProtectedRoute>
                      <AdminDashboard />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/admin/products" 
                  element={
                    <ProtectedRoute>
                      <AdminProducts />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/admin/products/new" 
                  element={
                    <ProtectedRoute>
                      <AdminProductForm />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/admin/products/edit/:id" 
                  element={
                    <ProtectedRoute>
                      <AdminProductForm />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/admin/orders" 
                  element={
                    <ProtectedRoute>
                      <AdminOrders />
                    </ProtectedRoute>
                  } 
                />
              </Routes>
            </main>
          </div>
        </Router>
      </AdminProvider>
    </ErrorBoundary>
  )
}

export default App
