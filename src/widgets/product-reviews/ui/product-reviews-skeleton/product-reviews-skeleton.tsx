import { AddReviewTriggerSkeleton } from '@/src/features/add-review';
import { ReviewCardSkeleton } from '@/src/entities/review';
import { cn } from '@/src/shared/lib';
import { HeadingSkeleton } from '@/src/shared/ui/common';
import { REVIEWS_PER_PAGE } from '../../model/constants';
import s from './product-reviews-skeleton.module.scss';
import contentStyles from '../product-reviews-content/product-reviews-content.module.scss';
import listStyles from '../product-reviews-list/product-reviews-list.module.scss';

export const ProductReviewsSkeleton = ({
  count = REVIEWS_PER_PAGE,
}: {
  count?: number;
}) => {
  return (
    <div aria-hidden='true'>
      <HeadingSkeleton
        variant='h3'
        width='100%'
        className={cn(contentStyles.title, s.title)}
      />

      <div className={contentStyles.grid}>
        <div className={cn(listStyles.list, contentStyles.reviewList)}>
          {Array.from({ length: count }).map((_, index) => (
            <ReviewCardSkeleton key={index} />
          ))}
        </div>

        <div className={contentStyles.form}>
          <AddReviewTriggerSkeleton />
        </div>
      </div>
    </div>
  );
};
