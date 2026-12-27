import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import {
  getProductBySlug,
  getProductImagesBySlug,
} from '@/src/entities/product/server';
import { ProductGalleryContent } from './product-gallery-content/product-gallery-content';
import { ProductGalleryEmpty } from './product-gallery-empty/product-gallery-empty';
import { ProductGallerySkeleton } from './product-gallery-skeleton/product-gallery-skeleton';

const ProductGalleryAsync = async ({
  productSlug,
}: {
  productSlug: string;
}) => {
  const product = await getProductBySlug(productSlug);
  if (!product) {
    notFound();
  }

  const images = await getProductImagesBySlug(productSlug);

  if (!images.length) return <ProductGalleryEmpty />;

  return <ProductGalleryContent images={images} />;
};

export const ProductGallery = ({ productSlug }: { productSlug: string }) => {
  return (
    <Suspense fallback={<ProductGallerySkeleton />}>
      <ProductGalleryAsync productSlug={productSlug} />
    </Suspense>
  );
};
