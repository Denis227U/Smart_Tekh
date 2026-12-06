import { Loader } from '@/src/shared/ui/common';
import s from './hero-carousel-skeleton.module.scss';

export const HeroCarouselSkeleton = () => {
  return (
    <div className={s.wrapper}>
      <Loader
        color='dark'
        size='lg'
      />
    </div>
  );
};
