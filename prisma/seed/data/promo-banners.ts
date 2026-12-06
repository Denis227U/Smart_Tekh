import { Prisma } from '@/src/shared/api/prisma/generated/client';

type PromoBannerSeedData = Omit<Prisma.PromoBannerCreateInput, 'image'> & {
  image: string;
};

export const promoBanners: PromoBannerSeedData[] = [
  {
    title: 'Умные часы — Твой ритм под контролем',
    link: '/catalog/unnie-chasi',
    image: 'image_1.webp',
    priority: 0,
    isActive: true,
  },
  {
    title: 'Хиты продаж — Самый популярный электротранспорт',
    link: '/catalog?sort=popular',
    image: 'image_2.webp',
    priority: 1,
    isActive: true,
  },
  {
    title: 'Наушники PREMIUM COMFORT',
    link: '/catalog/aksessuary',
    image: 'image_3.webp',
    priority: 2,
    isActive: true,
  },
  {
    title: 'Гироскутеры — Движение в стиле будущего',
    link: '/catalog/giroskuteri',
    image: 'image_4.webp',
    priority: 3,
    isActive: true,
  },
  {
    title: 'Ноутбуки — Максимум скорости в каждом проекте',
    link: '/catalog/noutbuki',
    image: 'image_5.webp',
    priority: 4,
    isActive: true,
  },
];
