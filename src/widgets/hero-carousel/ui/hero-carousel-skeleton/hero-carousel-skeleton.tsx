import { cn } from '@/src/shared/lib';
import { Skeleton } from '@/src/shared/ui/common';
import s from './hero-carousel-skeleton.module.scss';
import carouselStyles from '../hero-carousel-content/hero-carousel-content.module.scss';

export const HeroCarouselSkeleton = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(carouselStyles.heroCarousel, className)}
      aria-busy='true'
      aria-hidden='true'
    >
      <Skeleton
        className={s.skeleton}
        radius='md'
      />
    </div>
  );
};
