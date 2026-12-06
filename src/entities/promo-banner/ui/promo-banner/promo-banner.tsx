import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/src/shared/lib';
import type { PromoBannerDto } from '../../model/types';
import s from './promo-banner.module.scss';

export const PromoBanner = ({
  promoBanner,
  priority = false,
  className,
}: {
  promoBanner: PromoBannerDto;
  priority?: boolean;
  className?: string;
}) => {
  const { title, image: imageSrc, link } = promoBanner;

  const image = (
    <Image
      src={imageSrc}
      alt={title ?? 'Промо-баннер'}
      fill
      sizes='(max-width: 1024px) 100vw, 970px'
      priority={priority}
      className={s.image}
    />
  );

  if (!link) {
    return <div className={cn(s.banner, className)}>{image}</div>;
  }

  return (
    <Link
      href={link}
      className={cn(s.banner, className)}
      aria-label={title ?? 'Перейти по акции'}
    >
      {image}
    </Link>
  );
};
