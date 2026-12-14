import { Skeleton } from '../skeleton';
import s from './pagination.module.scss';

const DEFAULT_PAGINATION_SKELETON_COUNT = 5;

export const PaginationSkeleton = ({
  count = DEFAULT_PAGINATION_SKELETON_COUNT,
}: {
  count?: number;
}) => {
  return (
    <div
      className={s.wrapper}
      aria-hidden='true'
    >
      {Array.from({ length: count }).map((_, index) => (
        <Skeleton
          key={index}
          width='var(--size-button)'
          height='var(--size-button)'
        />
      ))}
    </div>
  );
};
