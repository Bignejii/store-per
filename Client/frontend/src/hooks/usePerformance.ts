import { useEffect, useRef } from 'react';

// Hook for monitoring component performance
export function usePerformanceMonitor(componentName: string) {
  const renderStartTime = useRef<number>(performance.now());
  const renderCount = useRef<number>(0);

  useEffect(() => {
    renderCount.current += 1;
    const renderTime = performance.now() - renderStartTime.current;

    // Log performance in development
    if (import.meta.env.DEV && renderTime > 16) { // 16ms is 60fps threshold
      console.warn(`Slow render detected: ${componentName} took ${renderTime.toFixed(2)}ms`);
    }

    // Reset for next render
    renderStartTime.current = performance.now();
  });

  return {
    renderCount: renderCount.current,
    markRenderStart: () => {
      renderStartTime.current = performance.now();
    }
  };
}

// Hook for measuring API call performance
export function useAPIPerformance() {
  const measureAPICall = async <T>(
    apiCall: () => Promise<T>,
    operationName: string
  ): Promise<T> => {
    const startTime = performance.now();
    
    try {
      const result = await apiCall();
      const duration = performance.now() - startTime;
      
      if (import.meta.env.DEV) {
        console.log(`API Call: ${operationName} completed in ${duration.toFixed(2)}ms`);
      }
      
      // Log slow API calls in production
      if (duration > 2000) { // 2 seconds threshold
        console.warn(`Slow API call: ${operationName} took ${duration.toFixed(2)}ms`);
      }
      
      return result;
    } catch (error) {
      const duration = performance.now() - startTime;
      console.error(`API Call failed: ${operationName} failed after ${duration.toFixed(2)}ms`, error);
      throw error;
    }
  };

  return { measureAPICall };
}

// Web Vitals monitoring (simplified version without external dependency)
export function useWebVitals() {
  useEffect(() => {
    if (import.meta.env.DEV) {
      // Manual performance monitoring fallback
      const measurePerformance = () => {
        // Measure First Contentful Paint
        const paintEntries = performance.getEntriesByType('paint');
        paintEntries.forEach(entry => {
          console.log(`${entry.name}: ${entry.startTime.toFixed(2)}ms`);
        });

        // Measure Navigation Timing
        const navigationEntry = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
        if (navigationEntry) {
          console.log(`Page Load Time: ${navigationEntry.loadEventEnd - navigationEntry.loadEventStart}ms`);
          console.log(`DOM Content Loaded: ${navigationEntry.domContentLoadedEventEnd - navigationEntry.domContentLoadedEventStart}ms`);
        }
      };

      // Run after page load
      if (document.readyState === 'complete') {
        measurePerformance();
      } else {
        window.addEventListener('load', measurePerformance);
      }
    }
  }, []);
}

// Memory usage monitoring
export function useMemoryMonitor() {
  useEffect(() => {
    const checkMemoryUsage = () => {
      if ('memory' in performance) {
        const memory = (performance as any).memory;
        const usedMB = (memory.usedJSHeapSize / 1024 / 1024).toFixed(2);
        const totalMB = (memory.totalJSHeapSize / 1024 / 1024).toFixed(2);
        const limitMB = (memory.jsHeapSizeLimit / 1024 / 1024).toFixed(2);

        if (import.meta.env.DEV) {
          console.log(`Memory Usage: ${usedMB}MB / ${totalMB}MB (Limit: ${limitMB}MB)`);
        }

        // Warn if memory usage is high
        const usagePercent = (memory.usedJSHeapSize / memory.jsHeapSizeLimit) * 100;
        if (usagePercent > 80) {
          console.warn(`High memory usage detected: ${usagePercent.toFixed(1)}%`);
        }
      }
    };

    // Check memory usage every 30 seconds in development
    const interval = import.meta.env.DEV ? setInterval(checkMemoryUsage, 30000) : null;

    return () => {
      if (interval) clearInterval(interval);
    };
  }, []);
}

// Bundle size analyzer (development only)
export function useBundleAnalyzer() {
  useEffect(() => {
    if (import.meta.env.DEV) {
      console.log('Bundle analysis available at build time with: npm run build -- --analyze');
    }
  }, []);
}