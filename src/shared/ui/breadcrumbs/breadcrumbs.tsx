import Link from 'next/link';
import { clientEnv } from '@/src/shared/config';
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

  const baseUrl = clientEnv.NEXT_PUBLIC_APP_URL.replace(/\/$/, '');

  console.log({ baseUrl });

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => {
      const normalizedHref = item.href
        ? item.href.startsWith('http')
          ? item.href
          : `${baseUrl}${item.href.startsWith('/') ? item.href : `/${item.href}`}`
        : undefined;

      return {
        '@type': 'ListItem',
        position: index + 1,
        name: item.label,
        ...(normalizedHref && { item: normalizedHref }),
      };
    }),
  };

  return (
    <nav
      aria-label='Хлебные крошки'
      className={cn(s.breadcrumbs, className)}
    >
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />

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
