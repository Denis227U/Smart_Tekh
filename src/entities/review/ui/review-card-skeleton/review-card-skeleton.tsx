import { cn } from '@/src/shared/lib';
import { Skeleton } from '@/src/shared/ui/common';
import s from './review-card-skeleton.module.scss';
import cardStyles from '../review-card/review-card.module.scss';

export const ReviewCardSkeleton = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(cardStyles.card, className)}
      aria-hidden='true'
    >
      <div className={cardStyles.header}>
        <Skeleton
          variant='surface'
          width={48}
          height={48}
          radius='circle'
        />

        <div className={cardStyles.meta}>
          <Skeleton
            variant='surface'
            width={90}
            height={20}
          />
          <Skeleton
            variant='surface'
            width={110}
            height={18}
          />
        </div>

        <div className={cardStyles.rating}>
          <Skeleton
            variant='surface'
            width={116}
            height={23}
          />
        </div>
      </div>

      <div className={cn(cardStyles.content, s.textLines)}>
        <Skeleton
          variant='surface'
          width='95%'
          height={20}
        />
        <Skeleton
          variant='surface'
          width='65%'
          height={20}
        />
      </div>
    </div>
  );
};
