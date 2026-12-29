import { useState, useEffect, useCallback } from 'react';
import { getStats } from '../hooks/usePrograms';
import type { Program } from '../types';

const basePath = import.meta.env.BASE_URL || '/socal-camps/';

const heroImages = [
  {
    src: `${basePath}images/hero-tug-of-war.jpg`,
    alt: 'Kids playing tug-of-war at a sunny outdoor summer camp',
  },
  {
    src: `${basePath}images/kids-soccer-park.jpg`,
    alt: 'Kids playing soccer in a park',
  },
  {
    src: `${basePath}images/kids-basketball.jpg`,
    alt: 'Youth basketball game',
  },
  {
    src: `${basePath}images/kids-camp-outdoors.jpg`,
    alt: 'Kids at an outdoor camp activity',
  },
  {
    src: `${basePath}images/kids-arts-crafts.jpg`,
    alt: 'Children doing arts and crafts activities',
  },
  {
    src: `${basePath}images/kids-swimming-pool.jpg`,
    alt: 'Kids enjoying swimming pool activities',
  },
  {
    src: `${basePath}images/kids-nature-camp.jpg`,
    alt: 'Kids enjoying outdoor nature camp with golden hour lighting',
  },
];

interface HeroProps {
  programs: Program[];
}

export function Hero({ programs }: HeroProps) {
  const stats = getStats(programs);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  const goToSlide = useCallback((index: number) => {
    if (index === currentIndex || isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex(index);
    setTimeout(() => setIsTransitioning(false), 1000);
  }, [currentIndex, isTransitioning]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setCurrentIndex((prev) => (prev + 1) % heroImages.length);
      setTimeout(() => setIsTransitioning(false), 1000);
    }, 6000);
    
    return () => clearInterval(interval);
  }, [prefersReducedMotion]);

  return (
    <section className="relative text-white py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background photos with crossfade */}
      <div className="absolute inset-0">
        {heroImages.map((image, index) => (
          <img
            key={image.src}
            src={image.src}
            alt={image.alt}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity ${
              prefersReducedMotion ? 'duration-0' : 'duration-1000'
            } ease-in-out ${index === currentIndex ? 'opacity-100' : 'opacity-0'}`}
            loading={index === 0 ? 'eager' : 'lazy'}
          />
        ))}
        {/* Dark gradient overlay for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      </div>
      
      {/* Content */}
      <div className="relative max-w-4xl mx-auto text-center">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4 drop-shadow-lg">
          Southern California
          <span className="block text-amber-300">Youth Camps & Sports Guide</span>
        </h1>
        
        <p className="text-lg sm:text-xl text-gray-100 mb-8 max-w-2xl mx-auto drop-shadow">
          {stats.totalPrograms} verified programs across {stats.cityCount} Southern California cities — 
          filter by city, age, season, budget, and more. All programs verified December 2026.
        </p>

        <div className="flex flex-wrap justify-center gap-4 sm:gap-8 mb-8">
          <StatBadge 
            value={stats.totalPrograms} 
            label="Verified Programs" 
            icon="📋"
          />
          <StatBadge 
            value={stats.cityCount} 
            label="Cities Covered" 
            icon="🏙️"
          />
          <StatBadge 
            value={stats.freeOrLowCost} 
            label="Free / Under $100" 
            icon="💚"
          />
        </div>

        {/* Slide indicator dots */}
        {!prefersReducedMotion && (
          <div className="flex justify-center gap-2 mt-6">
            {heroImages.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-white w-6'
                    : 'bg-white/50 hover:bg-white/75'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        )}

        <div className="text-sm text-gray-200 opacity-90 mt-4">
          Greater Los Angeles, San Gabriel Valley & nearby SoCal cities
        </div>
      </div>
    </section>
  );
}

function StatBadge({ value, label, icon }: { value: number; label: string; icon: string }) {
  return (
    <div className="bg-white/20 backdrop-blur-sm rounded-xl px-5 py-3 min-w-[140px]">
      <div className="text-2xl sm:text-3xl font-bold flex items-center justify-center gap-2">
        <span>{icon}</span>
        <span>{value}</span>
      </div>
      <div className="text-xs sm:text-sm text-orange-100 mt-1">{label}</div>
    </div>
  );
}
