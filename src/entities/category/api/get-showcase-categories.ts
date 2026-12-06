import { cacheLife, cacheTag } from 'next/cache';
import { prisma } from '@/src/shared/api';
import { mapToShowcaseCategoryDto } from '../lib/map-to-showcase-categories-dto';
import type { ShowcaseCategoryDto } from '../model/types';

/**
 * Fetches categories that have at least `minProducts` in-stock items,
 * eligible to be displayed as showcase sections on the home page.
 *
 * @param minProducts - Minimum number of in-stock products required.
 * @returns List of eligible categories.
 */
export const getShowcaseCategories = async (
  minProducts = 4,
): Promise<ShowcaseCategoryDto[]> => {
  'use cache';
  cacheLife('hours');
  cacheTag('categories', 'showcase-categories');

  const categories = await prisma.category.findMany({
    where: {
      isActive: true,
      products: {
        some: {
          stock: { gt: 0 },
        },
      },
    },
    select: {
      id: true,
      name: true,
      slug: true,
      _count: {
        select: {
          products: {
            where: { stock: { gt: 0 } },
          },
        },
      },
    },
  });

  return categories
    .filter((category) => category._count.products >= minProducts)
    .map(mapToShowcaseCategoryDto);
};
