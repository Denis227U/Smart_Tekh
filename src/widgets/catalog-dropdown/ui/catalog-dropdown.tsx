import { Suspense } from 'react';
import { getCategories } from '@/src/entities/category/server';
import { CatalogDropdownContent } from './catalog-dropdown-content/catalog-dropdown-content';
import { CatalogDropdownSkeleton } from './catalog-dropdown-skeleton/catalog-dropdown-skeleton';

export const CatalogDropdownAsync = async ({
  defaultOpen,
}: {
  defaultOpen: boolean;
}) => {
  const categories = await getCategories();

  return (
    <CatalogDropdownContent
      categories={categories}
      defaultOpen={defaultOpen}
    />
  );
};

export const CatalogDropdown = ({
  defaultOpen = false,
}: {
  defaultOpen: boolean;
}) => {
  return (
    <Suspense fallback={<CatalogDropdownSkeleton defaultOpen={defaultOpen} />}>
      <CatalogDropdownAsync defaultOpen={defaultOpen} />
    </Suspense>
  );
};
