import type { PrismaPromoBanner } from '@/src/shared/api';
import { getAssetUrl } from '@/src/shared/lib';
import type { PromoBannerDto } from '../model/types';

export const mapToPromoBannerDto = (
  banner: PrismaPromoBanner,
): PromoBannerDto => ({
  id: banner.id,
  title: banner.title,
  image: getAssetUrl(banner.image),
  link: banner.link,
});
