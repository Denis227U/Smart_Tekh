import { cn } from '@/src/shared/lib';
import { SafeImage } from '@/src/shared/ui/client';
import s from './product-gallery-empty.module.scss';

export const ProductGalleryEmpty = ({ className }: { className?: string }) => {
  return (
    <div className={cn(s.wrapper, className)}>
      <div className={s.slide}>
        <SafeImage
          src={null}
          fill
          alt='Фото товара отсутствует'
          sizes='(max-width: 1024px) 100vw, 530px'
        />
      </div>
    </div>
  );
};
