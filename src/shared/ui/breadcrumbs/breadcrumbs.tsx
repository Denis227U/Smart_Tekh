import Link from 'next/link';
import { cn } from '@/src/shared/lib';
import { Icon } from '@/src/shared/ui/common';
import { BreadcrumbItem } from './types';
import s from './breadcrumbs.module.scss';

export const Breadcrumbs = ({
  items,
  className,
}: {
  items: BreadcrumbItem[];
  className?: string;
}) => {
  if (!items.length) return null;

  return (
    <nav
      aria-label='Хлебные крошки'
      className={cn(s.breadcrumbs, className)}
    >
      <ol className={s.breadcrumbs__list}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li
              key={`${item.href ?? item.label}-${index}`}
              className={s.breadcrumbs__item}
              aria-current={isLast ? 'page' : undefined}
            >
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={s.breadcrumbs__link}
                >
                  {item.label}
                </Link>
              ) : (
                <span className={s.breadcrumbs__current}>{item.label}</span>
              )}

              {!isLast && (
                <Icon
                  name='ArrowRight'
                  aria-hidden='true'
                  size={13}
                  className={s.breadcrumbs__separator}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
