import { cacheLife, cacheTag } from 'next/cache';
import { prisma } from '@/src/shared/api';
import { mapToPromoBannerDto } from '../lib/map-to-promo-banner-dto';
import type { PromoBannerDto } from '../model/types';

/**
 * Fetches all active promo banners ordered by priority.
 */
export const getActivePromoBanners = async (): Promise<PromoBannerDto[]> => {
  'use cache';
  cacheLife('hours');
  cacheTag('promo-banners');

  const banners = await prisma.promoBanner.findMany({
    where: { isActive: true },
    orderBy: [{ priority: 'asc' }, { createdAt: 'desc' }],
  });

  return banners.map(mapToPromoBannerDto);
};
