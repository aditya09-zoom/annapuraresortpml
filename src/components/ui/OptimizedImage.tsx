"use client";

import { useCallback, useEffect, useState } from "react";
import Image, { type ImageProps } from "next/image";

const DEFAULT_FALLBACK_SRC = "/images/resort/exterior/resort-exterior-01.webp";

export interface OptimizedImageProps extends Omit<ImageProps, "onError"> {
  /** Fallback image shown if the primary src fails to load. */
  fallbackSrc?: string;
  /** Optional class override for the loading skeleton placeholder. */
  skeletonClassName?: string;
  /** Disables skeleton and fade-in (useful for critical priority LCP images). */
  disableSkeleton?: boolean;
}

/**
 * Reusable Next.js Image wrapper featuring a warm-sand shimmer skeleton,
 * smooth fade-in transition, cached-image completion detection, and a
 * safe single-hop fallback on broken image URLs.
 */
export function OptimizedImage({
  src,
  alt,
  className = "",
  fallbackSrc = DEFAULT_FALLBACK_SRC,
  skeletonClassName = "",
  disableSkeleton = false,
  priority = false,
  loading,
  quality = 82,
  fill,
  onLoad,
  ...props
}: OptimizedImageProps) {
  const skipPlaceholder = Boolean(priority || disableSkeleton);
  const [activeSrc, setActiveSrc] = useState(src);
  const [isLoaded, setIsLoaded] = useState(skipPlaceholder);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setActiveSrc(src);
    setHasError(false);
    setIsLoaded(skipPlaceholder);
  }, [src, skipPlaceholder]);

  const handleImgRef = useCallback(
    (img: HTMLImageElement | null) => {
      if (img && img.complete && img.naturalWidth > 0) {
        setIsLoaded(true);
      }
    },
    []
  );

  const handleLoad = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    setIsLoaded(true);
    onLoad?.(e);
  };

  const handleError = () => {
    if (!hasError && activeSrc !== fallbackSrc) {
      setHasError(true);
      setActiveSrc(fallbackSrc);
      return;
    }
    // Avoid infinite skeleton if both primary and fallback fail
    setIsLoaded(true);
  };

  const resolvedLoading = priority ? undefined : (loading ?? "lazy");
  const showSkeleton = !skipPlaceholder && !isLoaded;

  const imageElement = (
    <Image
      {...props}
      ref={handleImgRef}
      src={activeSrc}
      alt={alt}
      fill={fill}
      priority={priority}
      loading={resolvedLoading}
      quality={quality}
      onLoad={handleLoad}
      onError={handleError}
      className={`${className} ${
        skipPlaceholder
          ? ""
          : `transition-opacity duration-500 ease-out ${
              isLoaded ? "opacity-100" : "opacity-0"
            }`
      }`.trim()}
    />
  );

  if (fill) {
    return (
      <>
        {showSkeleton && (
          <span
            aria-hidden="true"
            className={`absolute inset-0 z-[1] pointer-events-none image-skeleton-shimmer ${skeletonClassName}`.trim()}
          />
        )}
        {imageElement}
      </>
    );
  }

  return (
    <span className="relative inline-block overflow-hidden">
      {showSkeleton && (
        <span
          aria-hidden="true"
          className={`absolute inset-0 z-[1] pointer-events-none image-skeleton-shimmer ${skeletonClassName}`.trim()}
        />
      )}
      {imageElement}
    </span>
  );
}
