import { useState, useEffect, useRef, useCallback } from 'react';

interface UseCarouselOptions {
  itemCount: number;
  autoScrollInterval?: number;
  slideWidth?: number;
  enabled?: boolean;
}

interface UseCarouselReturn {
  currentSlide: number;
  carouselRef: React.RefObject<HTMLDivElement | null>;
  goToSlide: (index: number) => void;
  nextSlide: () => void;
  prevSlide: () => void;
}

export const useCarousel = ({
  itemCount,
  autoScrollInterval = 3000,
  slideWidth = 300,
  enabled = true
}: UseCarouselOptions): UseCarouselReturn => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<number | null>(null);

  const goToSlide = useCallback((index: number) => {
    if (!carouselRef.current || itemCount === 0) return;
    
    const validIndex = Math.max(0, Math.min(index, itemCount - 1));
    setCurrentSlide(validIndex);
    
    const calculatedSlideWidth = window.innerWidth <= 768 
      ? window.innerWidth - 32 
      : slideWidth;
    const scrollPosition = validIndex * (calculatedSlideWidth + 16);
    
    carouselRef.current.scrollTo({
      left: scrollPosition,
      behavior: 'smooth'
    });
  }, [itemCount, slideWidth]);

  const nextSlide = useCallback(() => {
    const nextIndex = (currentSlide + 1) % itemCount;
    goToSlide(nextIndex);
  }, [currentSlide, itemCount, goToSlide]);

  const prevSlide = useCallback(() => {
    const prevIndex = currentSlide === 0 ? itemCount - 1 : currentSlide - 1;
    goToSlide(prevIndex);
  }, [currentSlide, itemCount, goToSlide]);

  // Auto-scroll effect
  useEffect(() => {
    if (!enabled || itemCount === 0) return;

    intervalRef.current = setInterval(nextSlide, autoScrollInterval);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [enabled, itemCount, autoScrollInterval, nextSlide]);

  // Handle manual scroll sync
  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const handleScroll = () => {
      const scrollLeft = carousel.scrollLeft;
      const calculatedSlideWidth = window.innerWidth <= 768 
        ? window.innerWidth - 32 
        : slideWidth;
      const newSlide = Math.round(scrollLeft / (calculatedSlideWidth + 16));
      setCurrentSlide(Math.max(0, Math.min(newSlide, itemCount - 1)));
    };

    carousel.addEventListener('scroll', handleScroll);
    return () => carousel.removeEventListener('scroll', handleScroll);
  }, [itemCount, slideWidth]);

  return {
    currentSlide,
    carouselRef,
    goToSlide,
    nextSlide,
    prevSlide
  };
};