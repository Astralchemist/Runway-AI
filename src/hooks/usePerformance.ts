import { useEffect } from 'react';

interface PerformanceMetrics {
  firstContentfulPaint?: number;
  largestContentfulPaint?: number;
  firstInputDelay?: number;
  cumulativeLayoutShift?: number;
}

export const usePerformance = () => {
  useEffect(() => {
    // Preload critical resources
    const preloadCriticalResources = () => {
      // Preload fonts
      const fontLink = document.createElement('link');
      fontLink.rel = 'preload';
      fontLink.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap';
      fontLink.as = 'style';
      fontLink.crossOrigin = 'anonymous';
      document.head.appendChild(fontLink);
    };

    // Measure performance metrics
    const measurePerformance = (): PerformanceMetrics => {
      const metrics: PerformanceMetrics = {};
      
      // Use the Performance Observer API if available
      if ('PerformanceObserver' in window) {
        try {
          // First Contentful Paint
          const observer = new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
              if (entry.name === 'first-contentful-paint') {
                metrics.firstContentfulPaint = entry.startTime;
              }
              if (entry.name === 'largest-contentful-paint') {
                metrics.largestContentfulPaint = entry.startTime;
              }
            }
          });
          
          observer.observe({ entryTypes: ['paint', 'largest-contentful-paint'] });
          
          // Clean up observer after 10 seconds
          setTimeout(() => observer.disconnect(), 10000);
        } catch (error) {
          console.warn('Performance measurement not supported:', error);
        }
      }
      
      return metrics;
    };

    // Optimize images loading
    const optimizeImages = () => {
      // Add loading="lazy" to images without it
      const images = document.querySelectorAll('img:not([loading])');
      images.forEach((img) => {
        (img as HTMLImageElement).loading = 'lazy';
      });
    };

    // Run optimizations
    preloadCriticalResources();
    const metrics = measurePerformance();
    optimizeImages();

    // Report to console in development
    if (process.env.NODE_ENV === 'development') {
      setTimeout(() => {
        console.log('Performance Metrics:', metrics);
      }, 3000);
    }
  }, []);

  // Return performance utility functions
  return {
    // Function to preload a resource
    preloadResource: (href: string, as: string) => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.href = href;
      link.as = as;
      document.head.appendChild(link);
    },
    
    // Function to prefetch a route
    prefetchRoute: (href: string) => {
      const link = document.createElement('link');
      link.rel = 'prefetch';
      link.href = href;
      document.head.appendChild(link);
    }
  };
};