import { Suspense } from 'react';
import { CatalogDropdownAsync } from './catalog-dropdown-async';
import { CatalogDropdownSkeleton } from './catalog-dropdown-skeleton/catalog-dropdown-skeleton';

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
