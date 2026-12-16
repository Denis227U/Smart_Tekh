import { cn } from '@/src/shared/lib';
import { HeadingSkeleton, Skeleton } from '@/src/shared/ui/common';
import tabsStyles from '@/src/shared/ui/tabs/tabs.module.scss';
import s from './product-tabs-skeleton.module.scss';
import descStyles from '../product-description/product-description.module.scss';

const TAB_WIDTHS = [80, 132, 64];
const DESCRIPTION_LINE_WIDTHS = ['100%', '96%', '98%', '92%', '95%', '64%'];

export const ProductTabsSkeleton = () => {
  return (
    <div aria-hidden='true'>
      <div className={cn(tabsStyles.list, s.tabsList)}>
        {TAB_WIDTHS.map((width, index) => (
          <div
            key={index}
            className={s.tabItem}
          >
            <Skeleton
              variant='surface'
              width={width}
              height={20}
            />
          </div>
        ))}
      </div>

      <div
        className={tabsStyles.content}
        data-active='true'
      >
        <HeadingSkeleton
          variant='h3'
          width='55%'
          className={descStyles.title}
        />

        <div className={cn(descStyles.text, s.textLines)}>
          {DESCRIPTION_LINE_WIDTHS.map((width, index) => (
            <Skeleton
              key={index}
              width={width}
              height={18}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
