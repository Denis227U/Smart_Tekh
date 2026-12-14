import {
  CharacteristicFilterSkeleton,
  PriceRangeFilterSkeleton,
} from '@/src/features/product-filter';
import { Skeleton } from '@/src/shared/ui/common';
import { CHARACTERISTIC_SKELETON_GROUPS } from '../../model/constants';
import sidebarStyles from '../catalog-sidebar-content/catalog-sidebar-content.module.scss';

export const CatalogSidebarSkeleton = () => {
  return (
    <div
      className={sidebarStyles.accordion}
      aria-hidden='true'
    >
      <div>
        <Skeleton
          width='100%'
          height={40}
        />

        <PriceRangeFilterSkeleton />
      </div>

      <div>
        {CHARACTERISTIC_SKELETON_GROUPS.map((optionWidths, index) => (
          <div
            key={index}
            className={sidebarStyles.accordionItem}
          >
            <Skeleton
              width='100%'
              height={40}
            />

            <CharacteristicFilterSkeleton optionWidths={optionWidths} />
          </div>
        ))}
      </div>
    </div>
  );
};
