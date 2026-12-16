import { cn } from '@/src/shared/lib';
import { MapViewSkeleton } from '@/src/shared/ui/client';
import { Skeleton } from '@/src/shared/ui/common';
import s from './pickup-selector-skeleton.module.scss';
import selectorStyles from '../pickup-selector/pickup-selector.module.scss';

const ADDRESS_WIDTHS = ['85%', '75%', '90%', '70%'];

export const PickupSelectorSkeleton = ({
  height = '340px',
}: {
  height?: string;
}) => {
  return (
    <div
      className={selectorStyles.pickupWrapper}
      style={{ '--pickup-selector-height': height } as React.CSSProperties}
    >
      <div className={selectorStyles.pickupFieldset}>
        <Skeleton
          className={selectorStyles.pickupDescription}
          width={210}
          height={18}
        />

        <div className={cn(selectorStyles.list, s.list)}>
          {ADDRESS_WIDTHS.map((width, index) => (
            <div
              key={index}
              className={s.item}
            >
              <Skeleton
                width={20}
                height={20}
                radius='circle'
              />

              <div className={selectorStyles.labelContainer}>
                <Skeleton
                  width={width}
                  height={20}
                />
                <Skeleton
                  width='55%'
                  height={16}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <MapViewSkeleton />
    </div>
  );
};
