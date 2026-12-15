import { cn } from '@/src/shared/lib';
import { HeadingSkeleton, Skeleton } from '@/src/shared/ui/common';
import s from './add-review-trigger-skeleton.module.scss';
import triggerStyles from '../add-review-trigger/add-review-trigger.module.scss';

export const AddReviewTriggerSkeleton = () => {
  return (
    <div
      className={cn(triggerStyles.wrapper, triggerStyles.reviewBlock)}
      aria-hidden='true'
    >
      <div className={s.textBlock}>
        <HeadingSkeleton
          variant='h6'
          width={230}
        />
        <Skeleton
          width={260}
          height={20}
        />
      </div>

      <Skeleton
        className={triggerStyles.button}
        height='var(--size-button)'
      />
    </div>
  );
};
