import { cn } from '@/src/shared/lib';
import { Skeleton } from '@/src/shared/ui/common';
import { CATEGORY_SKELETON_WIDTHS } from '../../model/constants';
import { CatalogTrigger } from '../catalog-trigger/catalog-trigger';
import s from './catalog-dropdown-skeleton.module.scss';
import contentStyles from '../catalog-dropdown-content/catalog-dropdown-content.module.scss';

export const CatalogDropdownSkeleton = ({
  defaultOpen,
}: {
  defaultOpen: boolean;
}) => {
  return (
    <nav
      className={cn(contentStyles.container, s.nav)}
      aria-busy='true'
    >
      <div
        className={s.triggerGuard}
        inert
      >
        <CatalogTrigger />
      </div>

      {defaultOpen && (
        <div
          className={cn(contentStyles.list, s.list)}
          aria-hidden='true'
        >
          {CATEGORY_SKELETON_WIDTHS.map((width, index) => (
            <div
              key={index}
              className={cn(contentStyles.item, s.row)}
            >
              <Skeleton
                variant='surface'
                width={32}
                height={32}
              />
              <Skeleton
                variant='surface'
                width={width}
                height={20}
              />
            </div>
          ))}
        </div>
      )}
    </nav>
  );
};
