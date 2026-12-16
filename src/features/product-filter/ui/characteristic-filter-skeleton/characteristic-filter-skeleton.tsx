import { cn } from '@/src/shared/lib';
import { Skeleton } from '@/src/shared/ui/common';
import { DEFAULT_OPTION_SKELETON_WIDTHS } from '../../model/constants';
import s from './characteristic-filter-skeleton.module.scss';
import filterStyles from '../characteristic-filter/characteristic-filter.module.scss';

export const CharacteristicFilterSkeleton = ({
  optionWidths = DEFAULT_OPTION_SKELETON_WIDTHS,
}: {
  optionWidths?: string[];
}) => {
  return (
    <div
      className={filterStyles.list}
      aria-hidden='true'
    >
      {optionWidths.map((width, index) => (
        <div
          key={index}
          className={cn(filterStyles.option, s.row)}
        >
          <Skeleton
            width={20}
            height={20}
          />
          <Skeleton
            width={width}
            height={18}
          />
        </div>
      ))}
    </div>
  );
};
