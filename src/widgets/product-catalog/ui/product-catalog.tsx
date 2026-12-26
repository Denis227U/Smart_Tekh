import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { getCategoryBySlug } from '@/src/entities/category/server';
import type { ProductFilters } from '@/src/entities/product';
import { DEFAULT_PRODUCTS_PER_PAGE } from '@/src/entities/product';
import { getProductsByFilters } from '@/src/entities/product/server';
import { getCurrentUser } from '@/src/entities/user/server';
import { ProductCatalogContent } from './product-catalog-content/product-catalog-content';
import { ProductCatalogEmpty } from './product-catalog-empty/product-catalog-empty';
import { ProductCatalogSkeleton } from './product-catalog-skeleton/product-catalog-skeleton';

const ProductCatalogAsync = async ({
  categorySlug,
  priceMin,
  priceMax,
  characteristics,
  page,
  sort,
  query,
  perPage = DEFAULT_PRODUCTS_PER_PAGE,
}: ProductFilters) => {
  if (categorySlug) {
    const category = await getCategoryBySlug(categorySlug);
    if (!category) {
      notFound();
    }
  }

  const { products, pagination } = await getProductsByFilters({
    categorySlug,
    priceMin,
    priceMax,
    characteristics,
    sort,
    page,
    perPage,
    query,
  });

  const user = await getCurrentUser();

  if (!products.length) return <ProductCatalogEmpty />;

  return (
    <ProductCatalogContent
      products={products}
      totalPages={pagination.totalPages}
      userId={user?.id}
    />
  );
};

export const ProductCatalog = (props: ProductFilters) => {
  return (
    <Suspense fallback={<ProductCatalogSkeleton />}>
      <ProductCatalogAsync {...props} />
    </Suspense>
  );
};
