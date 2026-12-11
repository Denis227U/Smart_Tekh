import { Suspense } from 'react';
import { DEFAULT_SHOWCASE_PRODUCTS_LIMIT } from '@/src/entities/product';
import { getRecommendedProducts } from '@/src/entities/product/server';
import { getCurrentUser } from '@/src/entities/user/server';
import { ProductShowcase } from './product-showcase/product-showcase';
import { ProductShowcaseSkeleton } from './product-showcase-skeleton/product-showcase-skeleton';

const TITLE = 'Рекомендуем';

interface RecommendedShowcaseProps {
  productSlug: string;
  categorySlug: string;
}

const RecommendedAsync = async ({
  productSlug,
  categorySlug,
}: RecommendedShowcaseProps) => {
  const products = await getRecommendedProducts({
    productSlug,
    categorySlug,
    limit: DEFAULT_SHOWCASE_PRODUCTS_LIMIT,
  });

  const user = await getCurrentUser();
  const userId = user?.id;

  return (
    <ProductShowcase
      title={TITLE}
      products={products}
      userId={userId}
    />
  );
};

export const RecommendedShowcase = (props: RecommendedShowcaseProps) => (
  <Suspense
    fallback={
      <ProductShowcaseSkeleton
        title={TITLE}
        hideViewAll
      />
    }
  >
    <RecommendedAsync {...props} />
  </Suspense>
);
