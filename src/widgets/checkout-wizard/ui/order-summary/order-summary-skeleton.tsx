import { cn } from '@/src/shared/lib';
import { HeadingSkeleton, Skeleton } from '@/src/shared/ui/common';
import s from './order-summary-skeleton.module.scss';
import summaryStyles from './order-summary.module.scss';

export const OrderSummarySkeleton = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(summaryStyles.summary, className)}
      aria-hidden='true'
    >
      <div className={summaryStyles.inner}>
        <HeadingSkeleton
          variant='h4'
          skeletonVariant='surface'
          width={96}
          className={summaryStyles.title}
        />

        <div className={summaryStyles.info}>
          <div className={summaryStyles.row}>
            <Skeleton
              variant='surface'
              width={150}
              height={22}
            />
            <Skeleton
              variant='surface'
              width={84}
              height={22}
            />
          </div>

          <div className={summaryStyles.row}>
            <Skeleton
              variant='surface'
              width={175}
              height={22}
            />
            <Skeleton
              variant='surface'
              width={90}
              height={22}
            />
          </div>
        </div>

        <div className={cn(summaryStyles.row, summaryStyles.rowTotal)}>
          <Skeleton
            variant='surface'
            width={104}
            height={28}
          />
          <Skeleton
            variant='surface'
            width={136}
            height={42}
          />
        </div>

        <Skeleton
          variant='surface'
          className={summaryStyles.submitBtn}
          height='var(--size-button)'
        />
      </div>

      <div className={s.agreement}>
        <Skeleton
          width={20}
          height={20}
        />
        <div className={s.agreementLines}>
          <Skeleton
            width='90%'
            height={16}
          />
          <Skeleton
            width='65%'
            height={16}
          />
        </div>
      </div>
    </div>
  );
};
