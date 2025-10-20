import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import { LazyWrapper, Home, Products, SingleProduct, Cart, OrderSuccess } from '../utils/lazyLoading';
import Navbar from '../components/Navbar';
import ErrorBoundary from '../components/ErrorBoundary';
import { PageLoading } from '../components/Loading';

// Root layout component
const RootLayout = () => (
  <div className="min-h-screen bg-gray-50">
    <LazyWrapper fallback={() => <div className="h-16 bg-slate-800"></div>}>
      <Navbar />
    </LazyWrapper>
    <main>
      <Outlet />
    </main>
  </div>
);

// Error fallback component
const ErrorFallback = ({ error }: { error: Error; errorInfo: React.ErrorInfo }) => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="text-center p-8">
      <h2 className="text-2xl font-bold text-red-600 mb-4">Page Error</h2>
      <p className="text-gray-600 mb-4">Sorry, this page encountered an error.</p>
      <button
        onClick={() => window.location.href = '/'}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Go Home
      </button>
      {import.meta.env.DEV && (
        <pre className="mt-4 text-xs text-left bg-gray-100 p-4 rounded overflow-auto">
          {error.toString()}
        </pre>
      )}
    </div>
  </div>
);

// Create optimized router with lazy loading
export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <ErrorFallback error={new Error('Route Error')} errorInfo={{} as React.ErrorInfo} />,
    children: [
      {
        index: true,
        element: (
          <LazyWrapper fallback={PageLoading} errorFallback={ErrorFallback}>
            <Home />
          </LazyWrapper>
        ),
      },
      {
        path: 'products',
        element: (
          <LazyWrapper fallback={PageLoading} errorFallback={ErrorFallback}>
            <Products />
          </LazyWrapper>
        ),
      },
      {
        path: 'products/:id',
        element: (
          <LazyWrapper fallback={PageLoading} errorFallback={ErrorFallback}>
            <SingleProduct />
          </LazyWrapper>
        ),
      },
      {
        path: 'cart',
        element: (
          <LazyWrapper fallback={PageLoading} errorFallback={ErrorFallback}>
            <Cart />
          </LazyWrapper>
        ),
      },
      {
        path: 'order-success',
        element: (
          <LazyWrapper fallback={PageLoading} errorFallback={ErrorFallback}>
            <OrderSuccess />
          </LazyWrapper>
        ),
      },
    ],
  },
]);

// App component with router
const AppRouter = () => (
  <ErrorBoundary>
    <RouterProvider router={router} />
  </ErrorBoundary>
);

export default AppRouter;