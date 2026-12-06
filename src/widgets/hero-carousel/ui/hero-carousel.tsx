import { Suspense } from 'react';
import { getActivePromoBanners } from '@/src/entities/promo-banner/server';
import { HeroCarouselContent } from './hero-carousel-content/hero-carousel-content';
import { HeroCarouselSkeleton } from './hero-carousel-skeleton/hero-carousel-skeleton';

const HeroCarouselAsync = async () => {
  const banners = await getActivePromoBanners();

  if (!banners.length) return null;

  return <HeroCarouselContent banners={banners} />;
};

export const HeroCarousel = () => (
  <Suspense fallback={<HeroCarouselSkeleton />}>
    <HeroCarouselAsync />
  </Suspense>
);
