import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import {
  getCharacteristicFiltersByCategory,
  getProductPriceRangeByCategory,
} from '@/src/features/product-filter/server';
import { getCategoryBySlug } from '@/src/entities/category/server';
import type { ProductFilters } from '@/src/entities/product';
import { CatalogSidebarContent } from './catalog-sidebar-content/catalog-sidebar-content';
import { CatalogSidebarSkeleton } from './catalog-sidebar-skeleton/catalog-sidebar-skeleton';

const CatalogSidebarAsync = async ({ categorySlug, query }: ProductFilters) => {
  if (categorySlug) {
    const category = await getCategoryBySlug(categorySlug);
    if (!category) {
      notFound();
    }
  }

  const priceRange = await getProductPriceRangeByCategory(categorySlug, query);

  if (!categorySlug) {
    return <CatalogSidebarContent priceRange={priceRange} />;
  }

  const characteristicGroups =
    await getCharacteristicFiltersByCategory(categorySlug);

  return (
    <CatalogSidebarContent
      characteristicGroups={characteristicGroups}
      priceRange={priceRange}
    />
  );
};

export const CatalogSidebar = ({ categorySlug, query }: ProductFilters) => {
  return (
    <Suspense fallback={<CatalogSidebarSkeleton />}>
      <CatalogSidebarAsync
        categorySlug={categorySlug}
        query={query}
      />
    </Suspense>
  );
};
