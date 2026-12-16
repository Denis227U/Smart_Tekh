import { cn } from '@/src/shared/lib';
import { Skeleton } from '@/src/shared/ui/common';
import s from './product-gallery-skeleton.module.scss';
import galleryStyles from '../product-gallery-content/product-gallery-content.module.scss';

export const ProductGallerySkeleton = () => {
  return (
    <div
      className={galleryStyles.wrapper}
      aria-hidden='true'
    >
      <div className={galleryStyles.inner}>
        <div className={galleryStyles.arrows}>
          <Skeleton
            className={cn(galleryStyles.arrow, s.arrow, s.prev)}
            width={48}
            height={48}
            radius='circle'
          />
          <Skeleton
            className={cn(galleryStyles.arrow, s.arrow, s.next)}
            width={48}
            height={48}
            radius='circle'
          />
        </div>

        <div className={cn(galleryStyles.mainGallery, s.mainGallery)}>
          <Skeleton
            className={galleryStyles.mainSlide}
            radius='md'
          />
        </div>

        <div className={cn(galleryStyles.thumbsGallery, s.thumbs)}>
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton
              key={index}
              width={56}
              height={56}
              radius='sm'
            />
          ))}
        </div>
      </div>
    </div>
  );
};
