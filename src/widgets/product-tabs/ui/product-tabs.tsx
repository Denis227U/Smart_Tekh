import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import {
  getProductBySlug,
  getProductCharacteristicsBySlug,
} from '@/src/entities/product/server';
import { ProductTabsContent } from './product-tabs-content';
import { ProductTabsSkeleton } from './product-tabs-skeleton/product-tabs-skeleton';

const ProductTabsAsync = async ({
  productSlug,
  reviews,
}: {
  productSlug: string;
  reviews: React.ReactNode;
}) => {
  const product = await getProductBySlug(productSlug);
  const productCharacteristics =
    await getProductCharacteristicsBySlug(productSlug);

  if (!product) return notFound();

  return (
    <ProductTabsContent
      title={product.title}
      description={product.description}
      characteristics={productCharacteristics}
      reviews={reviews}
    />
  );
};

export const ProductTabs = ({
  productSlug,
  reviews,
}: {
  productSlug: string;
  reviews: React.ReactNode;
}) => {
  return (
    <Suspense fallback={<ProductTabsSkeleton />}>
      <ProductTabsAsync
        productSlug={productSlug}
        reviews={reviews}
      />
    </Suspense>
  );
};
