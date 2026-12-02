import { cacheLife, cacheTag } from 'next/cache';
import { buildProductSearchCondition } from '@/src/entities/product';
import { prisma, type PrismaProductWhereInput } from '@/src/shared/api';
import { PriceRange } from '../model/types';

/**
 * Gets the minimum and maximum price range of products for the specified category.
 * Returns { min: 0, max: 0 } if there are no products in the category.
 * Returns the price range for all products if no category is provided.
 */
export async function getProductPriceRangeByCategory(
  categorySlug?: string,
  query?: string,
): Promise<PriceRange> {
  'use cache';
  cacheLife('days');
  const tags = ['catalog-filters'];
  if (categorySlug) {
    tags.push(`catalog-filters-${categorySlug}`);
  }
  cacheTag(...tags);

  const conditions: PrismaProductWhereInput[] = [];

  if (categorySlug) {
    conditions.push({ category: { slug: categorySlug } });
  }

  const searchWhere = buildProductSearchCondition(query);
  if (searchWhere) {
    conditions.push(searchWhere);
  }

  const where: PrismaProductWhereInput =
    conditions.length > 0 ? { AND: conditions } : {};

  const aggregations = await prisma.product.aggregate({
    where,
    _min: {
      price: true,
    },
    _max: {
      price: true,
    },
  });

  const minPrice = aggregations._min.price
    ? aggregations._min.price.toNumber()
    : 0;
  const maxPrice = aggregations._max.price
    ? aggregations._max.price.toNumber()
    : 0;

  if (minPrice === maxPrice) {
    return { min: minPrice, max: minPrice + 1 };
  }

  return {
    min: minPrice,
    max: maxPrice,
  };
}
