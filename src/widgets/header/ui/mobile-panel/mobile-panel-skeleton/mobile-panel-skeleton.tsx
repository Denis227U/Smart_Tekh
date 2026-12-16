import { cn } from '@/src/shared/lib';
import { Skeleton } from '@/src/shared/ui/common';
import s from './mobile-panel-skeleton.module.scss';
import panelStyles from '../mobile-panel-content/mobile-panel-content.module.scss';

const ITEMS_COUNT = 5;

export const MobilePanelSkeleton = () => {
  return (
    <div
      className={panelStyles.mobilePanel}
      aria-busy='true'
    >
      <div className={panelStyles.nav}>
        <ul className={panelStyles.list}>
          {Array.from({ length: ITEMS_COUNT }).map((_, index) => (
            <li
              key={index}
              className={panelStyles.item}
            >
              <div className={cn(panelStyles.button, s.buttonSkeleton)}>
                <Skeleton
                  className={s.bar}
                  width={24}
                  height={24}
                  radius='sm'
                />
                <Skeleton
                  className={s.bar}
                  width={44}
                  height={14}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
