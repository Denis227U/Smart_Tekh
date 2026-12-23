import 'server-only';

import { cacheLife, cacheTag } from 'next/cache';
import { prisma } from '@/src/shared/api';
import { mapToCategoryDto } from '../lib/map-to-categories-dto';
import type { CategoryDto } from '../model/types';

export const getCategoryBySlug = async (
  slug: string,
): Promise<CategoryDto | null> => {
  'use cache';
  cacheLife('hours');
  cacheTag('categories', `category-${slug}`);

  const category = await prisma.category.findUnique({
    where: {
      slug,
    },
  });

  if (!category) {
    return null;
  }

  return mapToCategoryDto(category);
};
