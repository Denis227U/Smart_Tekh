import { PrismaCategory } from '@/src/shared/api';
import type { ShowcaseCategoryDto } from '../model/types';

export const mapToShowcaseCategoryDto = (
  item: Pick<PrismaCategory, 'id' | 'name' | 'slug'>,
): ShowcaseCategoryDto => ({
  id: item.id,
  name: item.name,
  slug: item.slug,
});
