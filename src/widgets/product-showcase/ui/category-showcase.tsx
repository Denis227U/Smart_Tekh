import { Suspense } from 'react';
import { DEFAULT_SHOWCASE_PRODUCTS_LIMIT } from '@/src/entities/product';
import { getProductsByFilters } from '@/src/entities/product/server';
import { getCurrentUser } from '@/src/entities/user/server';
import { ROUTES } from '@/src/shared/routes';
import { ProductShowcase } from './product-showcase/product-showcase';
import { ProductShowcaseSkeleton } from './product-showcase-skeleton/product-showcase-skeleton';

interface CategoryShowcaseProps {
  title: string;
  categorySlug: string;
}

const CategoryShowcaseAsync = async ({
  title,
  categorySlug,
}: CategoryShowcaseProps) => {
  const { products } = await getProductsByFilters({
    categorySlug,
    sort: 'popular',
    perPage: DEFAULT_SHOWCASE_PRODUCTS_LIMIT,
    inStockOnly: true,
  });

  const user = await getCurrentUser();
  const userId = user?.id;

  return (
    <ProductShowcase
      title={title}
      viewAllHref={ROUTES.CATALOG.CATEGORY(categorySlug)}
      products={products}
      userId={userId}
    />
  );
};

export const CategoryShowcase = (props: CategoryShowcaseProps) => (
  <Suspense fallback={<ProductShowcaseSkeleton titleWidth={260} />}>
    <CategoryShowcaseAsync {...props} />
  </Suspense>
);
