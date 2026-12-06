import { PrismaPromoBanner } from '@/src/shared/api';

export type PromoBannerDto = Pick<
  PrismaPromoBanner,
  'id' | 'title' | 'image' | 'link'
>;
