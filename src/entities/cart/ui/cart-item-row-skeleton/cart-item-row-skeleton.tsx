import { cn } from '@/src/shared/lib';
import { HeadingSkeleton, Skeleton } from '@/src/shared/ui/common';
import s from './cart-item-row-skeleton.module.scss';
import rowStyles from '../cart-item-row/cart-item-row.module.scss';

export const CartItemRowSkeleton = ({
  className,
  showActions = true,
}: {
  className?: string;
  showActions?: boolean;
}) => {
  return (
    <li
      className={cn(rowStyles.row, className)}
      data-no-actions={!showActions || undefined}
      aria-hidden='true'
    >
      <Skeleton className={rowStyles.image} />

      <div className={cn(rowStyles.link, s.titleCol)}>
        <HeadingSkeleton
          variant='h6'
          lines={2}
          width='95%'
          lastLineWidth='35%'
          className={rowStyles.title}
        />
      </div>

      <div className={cn(rowStyles.counterWrp, s.counterCol)}>
        <Skeleton
          className={s.counter}
          height={44}
        />
      </div>

      <div className={cn(rowStyles.priceWrp, s.priceLines)}>
        <Skeleton
          width={56}
          height={15}
        />
        <Skeleton
          width={86}
          height={24}
        />
      </div>

      {showActions && (
        <div className={rowStyles.actions}>
          <div className={s.button}>
            <Skeleton
              width={32}
              height={32}
            />
          </div>
        </div>
      )}
    </li>
  );
};
