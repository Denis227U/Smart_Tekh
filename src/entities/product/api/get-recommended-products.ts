import { cacheLife, cacheTag } from 'next/cache';
import { prisma } from '@/src/shared/api';
import { mapToProductDto } from '../lib/map-to-product-dto';
import { DEFAULT_SHOWCASE_PRODUCTS_LIMIT } from '../model/constants';
import type { ProductDto } from '../model/types';

/**
 * Fetches recommended products for a product details page.
 *
 * Prioritizes in-stock products from the same category (excluding the current product),
 * ordered by popularity and rating. Falls back to popular products from other categories
 * if fewer than `limit` items are found.
 *
 * @param params - Current product slug, category slug, and item limit.
 * @returns List of mapped product DTOs.
 */
export const getRecommendedProducts = async ({
  productSlug,
  categorySlug,
  limit = DEFAULT_SHOWCASE_PRODUCTS_LIMIT,
}: {
  productSlug: string;
  categorySlug: string;
  limit?: number;
}): Promise<ProductDto[]> => {
  'use cache';
  cacheLife('hours');
  cacheTag('catalog-products', `recommended-products-${productSlug}`);

  // Primary: products from the same category
  const sameCategoryProducts = await prisma.product.findMany({
    where: {
      category: { slug: categorySlug },
      slug: { not: productSlug },
      stock: { gt: 0 },
    },
    orderBy: [{ views: 'desc' }, { rating: 'desc' }],
    take: limit,
    include: {
      category: { select: { slug: true } },
    },
  });

  if (sameCategoryProducts.length >= limit) {
    return sameCategoryProducts.map(mapToProductDto);
  }

  // Fallback: fill remaining slots with popular products from other categories
  const remaining = limit - sameCategoryProducts.length;
  const excludedSlugs = [
    productSlug,
    ...sameCategoryProducts.map((p) => p.slug),
  ];

  const fallbackProducts = await prisma.product.findMany({
    where: {
      slug: { notIn: excludedSlugs },
      stock: { gt: 0 },
    },
    orderBy: [{ views: 'desc' }, { rating: 'desc' }],
    take: remaining,
    include: {
      category: { select: { slug: true } },
    },
  });

  return [...sameCategoryProducts, ...fallbackProducts].map(mapToProductDto);
};
