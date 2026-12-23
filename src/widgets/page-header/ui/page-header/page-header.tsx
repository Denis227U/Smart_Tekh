import {
  Heading,
  Breadcrumbs,
  type BreadcrumbItem,
} from '@/src/shared/ui/common';
import type { ReactNode } from 'react';
import s from './page-header.module.scss';

export const PageHeader = ({
  title,
  breadcrumbs,
}: {
  title?: ReactNode;
  breadcrumbs?: BreadcrumbItem[];
}) => {
  return (
    <div className={s.wrapper}>
      {breadcrumbs && (
        <Breadcrumbs
          className={s.breadcrumbs}
          items={breadcrumbs}
        />
      )}
      {title && (
        <Heading
          tag='h1'
          variant='h1'
        >
          {title}
        </Heading>
      )}
    </div>
  );
};
