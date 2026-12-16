import { CartItemRowSkeleton } from '@/src/entities/cart';
import { cn } from '@/src/shared/lib';
import { Skeleton } from '@/src/shared/ui/common';
import s from './cart-items-step.module.scss';

export const CartItemsSkeleton = ({
  count = 2,
  isCollapsed = false,
}: {
  count?: number;
  isCollapsed?: boolean;
}) => {
  return (
    <ul
      className={cn(s.list, isCollapsed && s.collapsed)}
      aria-busy='true'
    >
      {Array.from({ length: count }).map((_, index) =>
        isCollapsed ? (
          <li key={index}>
            <Skeleton
              width={80}
              height={80}
            />
          </li>
        ) : (
          <CartItemRowSkeleton
            key={index}
            className={s.item}
          />
        ),
      )}
    </ul>
  );
};
