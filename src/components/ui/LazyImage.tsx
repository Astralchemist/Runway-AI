import React, { useState } from 'react';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';

interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
  placeholder?: string;
  width?: number;
  height?: number;
  onLoad?: () => void;
  onError?: () => void;
  webpSrc?: string;
  sizes?: string;
  priority?: boolean;
}

const LazyImage: React.FC<LazyImageProps> = ({
  src,
  alt,
  className = '',
  placeholder,
  width,
  height,
  onLoad,
  onError,
  webpSrc,
  sizes,
  priority = false
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const { elementRef, isIntersecting } = useIntersectionObserver({
    threshold: 0.1,
    triggerOnce: true
  });

  const handleLoad = () => {
    setIsLoaded(true);
    onLoad?.();
  };

  const handleError = () => {
    setHasError(true);
    onError?.();
  };

  const placeholderSrc = placeholder || `data:image/svg+xml;base64,${btoa(`
    <svg width="${width || 400}" height="${height || 300}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#f3f4f6"/>
      <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="14" fill="#9ca3af" text-anchor="middle" dy=".3em">
        Loading...
      </text>
    </svg>
  `)}`;

  const errorSrc = `data:image/svg+xml;base64,${btoa(`
    <svg width="${width || 400}" height="${height || 300}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#fee2e2"/>
      <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="14" fill="#ef4444" text-anchor="middle" dy=".3em">
        Failed to load
      </text>
    </svg>
  `)}`;

  return (
    <div
      ref={elementRef as React.RefObject<HTMLDivElement>}
      className={`relative overflow-hidden ${className}`}
      style={{ width, height }}
    >
      {hasError ? (
        <img
          src={errorSrc}
          alt={`Error loading ${alt}`}
          className="w-full h-full object-cover"
          width={width}
          height={height}
        />
      ) : (
        <>
          {/* Placeholder */}
          {!isLoaded && (
            <img
              src={placeholderSrc}
              alt=""
              className="w-full h-full object-cover"
              width={width}
              height={height}
              aria-hidden="true"
            />
          )}
          
          {/* Actual image with WebP support */}
          {(isIntersecting || priority) && (
            <picture>
              {webpSrc && (
                <source 
                  srcSet={webpSrc} 
                  type="image/webp" 
                  sizes={sizes}
                />
              )}
              <img
                src={src}
                alt={alt}
                className={`w-full h-full object-cover transition-opacity duration-300 ${
                  isLoaded ? 'opacity-100' : 'opacity-0'
                } ${!isLoaded ? 'absolute inset-0' : ''}`}
                onLoad={handleLoad}
                onError={handleError}
                width={width}
                height={height}
                sizes={sizes}
                loading={priority ? "eager" : "lazy"}
                decoding="async"
              />
            </picture>
          )}
        </>
      )}
    </div>
  );
};

export default LazyImage;