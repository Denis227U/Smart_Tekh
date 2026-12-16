import { Skeleton } from '@/src/shared/ui/common';
import s from './price-range-filter-skeleton.module.scss';
import filterStyles from '../price-range-filter/price-range-filter.module.scss';

export const PriceRangeFilterSkeleton = () => {
  return (
    <div
      className={filterStyles.wrapper}
      aria-hidden='true'
    >
      <div className={filterStyles.field}>
        <Skeleton
          width={20}
          height={18}
        />
        <Skeleton
          className={s.input}
          height={48}
          radius='none'
        />
      </div>

      <div className={filterStyles.field}>
        <Skeleton
          width={20}
          height={18}
        />
        <Skeleton
          className={s.input}
          height={48}
          radius='none'
        />
      </div>

      <div className={filterStyles.range}>
        <div className={filterStyles.trackWrapper}>
          <Skeleton
            className={filterStyles.trackLine}
            width='100%'
            height={6}
          />
        </div>
      </div>
    </div>
  );
};
