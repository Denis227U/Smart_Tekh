import { Suspense } from 'react';
import { DEFAULT_SHOWCASE_PRODUCTS_LIMIT } from '@/src/entities/product';
import { getProductsByFilters } from '@/src/entities/product/server';
import { getCurrentUser } from '@/src/entities/user/server';
import { ROUTES } from '@/src/shared/routes';
import { ProductShowcase } from './product-showcase/product-showcase';
import { ProductShowcaseSkeleton } from './product-showcase-skeleton/product-showcase-skeleton';

const TITLE = 'Новинки';

const NewArrivalsAsync = async () => {
  const { products } = await getProductsByFilters({
    sort: 'newest',
    perPage: DEFAULT_SHOWCASE_PRODUCTS_LIMIT,
    inStockOnly: true,
  });

  const user = await getCurrentUser();
  const userId = user?.id;

  return (
    <ProductShowcase
      title={TITLE}
      viewAllHref={`${ROUTES.CATALOG.INDEX}?sort=newest`}
      products={products}
      userId={userId}
    />
  );
};

export const NewArrivalsShowcase = () => (
  <Suspense
    fallback={
      <ProductShowcaseSkeleton
        title={TITLE}
        showStaticViewAll
      />
    }
  >
    <NewArrivalsAsync />
  </Suspense>
);
