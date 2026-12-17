import { getCategories } from '@/src/entities/category/server';
import { CatalogDropdownContent } from './catalog-dropdown-content/catalog-dropdown-content';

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
