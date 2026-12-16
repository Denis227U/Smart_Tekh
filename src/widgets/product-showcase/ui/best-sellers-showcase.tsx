import { Suspense } from 'react';
import { DEFAULT_SHOWCASE_PRODUCTS_LIMIT } from '@/src/entities/product';
import { getProductsByFilters } from '@/src/entities/product/server';
import { getCurrentUser } from '@/src/entities/user/server';
import { ROUTES } from '@/src/shared/routes';
import { ProductShowcase } from './product-showcase/product-showcase';
import { ProductShowcaseSkeleton } from './product-showcase-skeleton/product-showcase-skeleton';

const TITLE = 'Хиты продаж';

const BestSellersAsync = async () => {
  const { products } = await getProductsByFilters({
    sort: 'popular',
    perPage: DEFAULT_SHOWCASE_PRODUCTS_LIMIT,
    inStockOnly: true,
  });

  const user = await getCurrentUser();
  const userId = user?.id;

  return (
    <ProductShowcase
      title={TITLE}
      viewAllHref={`${ROUTES.CATALOG.INDEX}?sort=popular`}
      products={products}
      userId={userId}
      preloadImages
    />
  );
};

export const BestSellersShowcase = () => (
  <Suspense
    fallback={
      <ProductShowcaseSkeleton
        title={TITLE}
        showStaticViewAll
      />
    }
  >
    <BestSellersAsync />
  </Suspense>
);
