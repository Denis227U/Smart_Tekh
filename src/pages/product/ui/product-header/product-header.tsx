import { notFound } from 'next/navigation';
import { PageHeader } from '@/src/widgets/page-header';
import { getCategoryBySlug } from '@/src/entities/category/server';
import { getProductBySlug } from '@/src/entities/product/server';
import { createBreadcrumbs } from '@/src/shared/lib';
import { ROUTES } from '@/src/shared/routes';

export const ProductHeader = async ({
  productSlug,
}: {
  productSlug: string;
}) => {
  const product = await getProductBySlug(productSlug);

  if (!product) return notFound();

  const category = await getCategoryBySlug(product.categorySlug);

  const breadcrumbs = [];

  if (category) {
    breadcrumbs.push({
      label: category.name,
      href: ROUTES.CATALOG.CATEGORY(category.slug),
    });
  }

  breadcrumbs.push({
    label: product.title,
  });

  return <PageHeader breadcrumbs={createBreadcrumbs(breadcrumbs)} />;
};
