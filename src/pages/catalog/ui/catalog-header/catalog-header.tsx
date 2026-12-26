import { notFound } from 'next/navigation';
import { PageHeader } from '@/src/widgets/page-header';
import { getCategoryBySlug } from '@/src/entities/category/server';
import { createBreadcrumbs } from '@/src/shared/lib';
import { ROUTES } from '@/src/shared/routes';
import { type BreadcrumbItem } from '@/src/shared/ui/common';

export const CatalogHeader = async ({
  categorySlug,
  query,
}: {
  categorySlug?: string;
  query?: string;
}) => {
  const category = categorySlug ? await getCategoryBySlug(categorySlug) : null;

  if (categorySlug && !category) {
    notFound();
  }

  const breadcrumbs: BreadcrumbItem[] = [
    {
      label: 'Каталог',
      href: ROUTES.CATALOG.INDEX,
    },
  ];

  if (category) {
    breadcrumbs.push({ label: category.name });
  } else if (query) {
    breadcrumbs.push({ label: `Поиск: «${query}»` });
  }

  let pageTitle = 'Каталог';
  if (category) {
    pageTitle = category.name;
  } else if (query) {
    pageTitle = `Поиск товаров по запросу «${query}»`;
  }

  return (
    <PageHeader
      title={pageTitle}
      breadcrumbs={createBreadcrumbs(breadcrumbs)}
    />
  );
};
