import { Suspense } from 'react';
import { Loader } from '@/src/shared/ui/common';
import { CatalogDropdownAsync } from './catalog-dropdown-async';

export const CatalogDropdown = ({
  defaultOpen = false,
}: {
  defaultOpen: boolean;
}) => {
  return (
    <Suspense fallback={<Loader size='md' />}>
      <CatalogDropdownAsync defaultOpen={defaultOpen} />
    </Suspense>
  );
};
