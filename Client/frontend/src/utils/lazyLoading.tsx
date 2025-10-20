import React, { lazy, Suspense, useState, useRef, useEffect } from 'react';
import { PageLoading } from '../components/Loading';
import ErrorBoundary from '../components/ErrorBoundary';

// Lazy load all page components
export const Home = lazy(() => import('../pages/Home'));
export const Products = lazy(() => import('../pages/Products'));
export const SingleProduct = lazy(() => import('../pages/SingleProduct'));
export const Cart = lazy(() => import('../pages/Cart'));
export const OrderSuccess = lazy(() => import('../pages/OrderSuccess'));

// Lazy load heavy components
export const ProductCard = lazy(() => import('../components/ProductCard'));

// HOC for wrapping lazy components with Suspense and Error Boundary
interface LazyWrapperProps {
  children: React.ReactNode;
  fallback?: React.ComponentType;
  errorFallback?: React.ComponentType<{ error: Error; errorInfo: React.ErrorInfo }>;
}

export const LazyWrapper: React.FC<LazyWrapperProps> = ({
  children,
  fallback: Fallback = PageLoading,
  errorFallback
}) => (
  <ErrorBoundary fallback={errorFallback}>
    <Suspense fallback={<Fallback />}>
      {children}
    </Suspense>
  </ErrorBoundary>
);

// Component for lazy loading images
interface LazyImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallback?: string;
  className?: string;
}

export const LazyImage: React.FC<LazyImageProps> = ({
  src,
  alt,
  fallback = '/placeholder-image.jpg',
  className = '',
  ...props
}) => {
  const handleError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.target as HTMLImageElement;
    if (target.src !== fallback) {
      target.src = fallback;
    }
  };

  return (
    <img
      src={src}
      alt={alt}
      className={`transition-opacity duration-300 ${className}`}
      onError={handleError}
      loading="lazy"
      {...props}
    />
  );
};

// Hook for intersection observer (for lazy loading)
export function useIntersectionObserver(
  options: IntersectionObserverInit = {}
): [React.RefObject<HTMLDivElement | null>, boolean] {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const targetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setIsIntersecting(entry.isIntersecting);
    }, options);

    const currentTarget = targetRef.current;
    if (currentTarget) {
      observer.observe(currentTarget);
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget);
      }
    };
  }, [options]);

  return [targetRef, isIntersecting];
}

// Component for lazy loading sections
interface LazySectionProps {
  children: React.ReactNode;
  fallback?: React.ComponentType;
  className?: string;
  threshold?: number;
}

export const LazySection: React.FC<LazySectionProps> = ({
  children,
  fallback: Fallback,
  className = '',
  threshold = 0.1
}) => {
  const [ref, isVisible] = useIntersectionObserver({
    threshold,
    rootMargin: '100px'
  });

  return (
    <div ref={ref} className={className}>
      {isVisible ? children : Fallback ? <Fallback /> : <div className="h-64"></div>}
    </div>
  );
};