import { connection } from 'next/server';
import { cache } from 'react';
import type { ShowcaseCategoryDto } from '@/src/entities/category';
import { getShowcaseCategories } from '@/src/entities/category/server';
import { DEFAULT_SHOWCASE_PRODUCTS_LIMIT } from '@/src/entities/product';
import { shuffle } from '@/src/shared/lib';

/**
 * Per-request memoized shuffled list of eligible showcase categories.
 * Guarantees that multiple `RandomCategoryShowcase` slots on the same page
 * never render duplicate categories.
 */
export const getShuffledShowcaseCategories = cache(
  async (): Promise<ShowcaseCategoryDto[]> => {
    await connection();

    const eligibleCategories = await getShowcaseCategories(
      DEFAULT_SHOWCASE_PRODUCTS_LIMIT,
    );

    return shuffle(eligibleCategories);
  },
);
