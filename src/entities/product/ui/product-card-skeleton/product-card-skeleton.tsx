import { cn } from '@/src/shared/lib';
import { Skeleton } from '@/src/shared/ui/common';
import s from './product-card-skeleton.module.scss';
import cardStyles from '../product-card/product-card.module.scss';

export const ProductCardSkeleton = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(cardStyles.card, s.card, className)}
      aria-hidden='true'
    >
      <div className={cardStyles.header}>
        <Skeleton
          className={cardStyles.imageLink}
          width='100%'
          height={220}
        />

        <Skeleton
          width={80}
          height={23}
        />

        <div className={s.titleLines}>
          <Skeleton
            width='95%'
            height={22}
          />
          <Skeleton
            width='65%'
            height={22}
          />
        </div>
      </div>

      <div className={cardStyles.reviewBlock}>
        <Skeleton
          width={116}
          height={23}
        />
        <Skeleton
          width={48}
          height={23}
        />
      </div>

      <div className={cn(cardStyles.priceBlock, s.priceLines)}>
        <Skeleton
          width={56}
          height={22}
        />
        <Skeleton
          width={88}
          height={30}
        />
      </div>

      <div className={cardStyles.actions}>
        <Skeleton
          width='var(--size-button)'
          height='var(--size-button)'
        />
        <Skeleton
          width='var(--size-button)'
          height='var(--size-button)'
        />
      </div>

      <div className={cardStyles.footer}>
        <div className={cardStyles.footerActions}>
          <Skeleton height='var(--size-button)' />
          <Skeleton
            width='var(--size-button)'
            height='var(--size-button)'
          />
        </div>
      </div>
    </div>
  );
};
