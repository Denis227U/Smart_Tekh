import { cacheLife, cacheTag } from 'next/cache';
import { prisma } from '@/src/shared/api';
import type {
  PrismaProductOrderByWithRelationInput,
  PrismaProductWhereInput,
} from '@/src/shared/api';
import { buildProductSearchCondition } from '../lib/build-product-search-condition';
import { mapToProductDto } from '../lib/map-to-product-dto';
import { DEFAULT_PRODUCTS_PER_PAGE } from '../model/constants';
import type { Pagination, ProductDto, ProductFilters } from '../model/types';

export const getProductsByFilters = async (
  filters: ProductFilters,
): Promise<{
  products: ProductDto[];
  pagination: Pagination;
}> => {
  'use cache';

  const {
    categorySlug,
    query,
    priceMin,
    priceMax,
    characteristics = [],
    sort = 'newest',
    page = 1,
    perPage = DEFAULT_PRODUCTS_PER_PAGE,
    inStockOnly = false,
  } = filters;

  cacheLife('hours');
  cacheTag(
    'catalog-products',
    categorySlug ? `catalog-products-${categorySlug}` : 'catalog-products-all',
  );

  const conditions: PrismaProductWhereInput[] = [];

  // Filter by category
  if (categorySlug) {
    conditions.push({ category: { slug: categorySlug } });
  }

  // Filter by stock availability
  if (inStockOnly) {
    conditions.push({ stock: { gt: 0 } });
  }

  // Filter by price
  const hasMinPrice = priceMin !== undefined && !Number.isNaN(priceMin);
  const hasMaxPrice = priceMax !== undefined && !Number.isNaN(priceMax);

  if (priceMin !== undefined || priceMax !== undefined) {
    conditions.push({
      price: {
        ...(hasMinPrice && { gte: priceMin }),
        ...(hasMaxPrice && { lte: priceMax }),
      },
    });
  }

  // Filter by characteristics
  characteristics.forEach(({ name, values }) => {
    if (values.length > 0) {
      conditions.push({
        characteristics: {
          some: {
            name,
            value: { in: values },
          },
        },
      });
    }
  });

  // Search query
  const searchWhere = buildProductSearchCondition(query);
  if (searchWhere) {
    conditions.push(searchWhere);
  }

  const where: PrismaProductWhereInput =
    conditions.length > 0 ? { AND: conditions } : {};

  // Sorting
  let orderBy: PrismaProductOrderByWithRelationInput;
  switch (sort) {
    case 'price_asc':
      orderBy = { price: 'asc' };
      break;
    case 'price_desc':
      orderBy = { price: 'desc' };
      break;
    case 'rating':
      orderBy = { rating: 'desc' };
      break;
    case 'popular':
      orderBy = { views: 'desc' };
      break;
    case 'newest':
    default:
      orderBy = { createdAt: 'desc' };
      break;
  }

  // Pagination
  const skip = (page - 1) * perPage;

  const [rawProducts, total] = await Promise.all([
    prisma.product.findMany({
      where,
      orderBy,
      skip,
      take: perPage,
      include: {
        category: { select: { slug: true } },
      },
    }),
    prisma.product.count({
      where,
    }),
  ]);

  return {
    products: rawProducts.map(mapToProductDto),
    pagination: {
      page,
      perPage,
      total,
      totalPages: Math.ceil(total / perPage),
    },
  };
};
