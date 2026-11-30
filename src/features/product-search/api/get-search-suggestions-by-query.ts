import 'server-only';

import { cacheLife, cacheTag } from 'next/cache';
import { prisma, type PrismaProductSelect } from '@/src/shared/api';
import { SearchSuggestionsDto } from '../model/types';

const searchProductSelect = {
  id: true,
  title: true,
  slug: true,
  brand: true,
  price: true,
  oldPrice: true,
  coverThumbnail: true,
  coverImageAlt: true,
  category: {
    select: { slug: true },
  },
} satisfies PrismaProductSelect;

/**
 * Performs a parallel search for categories, brands, and products in the database and caches the result.
 *
 * @async
 * @param {string} normalizedQuery - Normalized search query (lowercase, trimmed, length >= 2).
 * @returns {Promise<SearchSuggestionsDto>} Object containing matched categories (up to 2), brands (up to 2), and products (up to 5).
 */
const fetchCachedSuggestions = async (
  normalizedQuery: string,
): Promise<SearchSuggestionsDto> => {
  'use cache';
  cacheLife('hours');
  cacheTag('catalog-products', 'catalog-categories', 'search-suggestions');

  const [categories, rawBrands, rawProducts] = await Promise.all([
    // 1. Search by category
    prisma.category.findMany({
      where: {
        name: { contains: normalizedQuery, mode: 'insensitive' },
      },
      select: {
        id: true,
        name: true,
        slug: true,
      },
      take: 2,
    }),

    // 2. Search for brands
    prisma.product.findMany({
      where: {
        brand: { contains: normalizedQuery, mode: 'insensitive' },
      },
      select: {
        brand: true,
      },
      distinct: ['brand'],
      take: 2,
    }),

    // 3. Search for specific products
    prisma.product.findMany({
      where: {
        OR: [
          { title: { contains: normalizedQuery, mode: 'insensitive' } },
          { brand: { contains: normalizedQuery, mode: 'insensitive' } },
          { description: { contains: normalizedQuery, mode: 'insensitive' } },
          {
            characteristics: {
              some: {
                isSearchable: true,
                value: { contains: normalizedQuery, mode: 'insensitive' },
              },
            },
          },
        ],
      },
      select: searchProductSelect,
      orderBy: [{ stock: 'desc' }, { views: 'desc' }],
      take: 5,
    }),
  ]);

  return {
    categories,
    brands: rawBrands.map((item) => item.brand),
    products: rawProducts.map(({ category, price, oldPrice, ...rest }) => ({
      ...rest,
      categorySlug: category.slug,
      price: Number(price),
      oldPrice: oldPrice ? Number(oldPrice) : null,
    })),
  };
};

/**
 * Returns search suggestions (categories, brands, products) based on a user query.
 *
 * Normalizes the input string first. If the trimmed query is shorter than 2 characters,
 * returns empty arrays without hitting the cache or database.
 *
 * @async
 * @param {string} query - Raw search string from user input.
 * @returns {Promise<SearchSuggestionsDto>} DTO containing search suggestion results.
 */
export const getSearchSuggestionsByQuery = async (
  query: string,
): Promise<SearchSuggestionsDto> => {
  const normalizedQuery = query.trim().toLowerCase();

  if (normalizedQuery.length < 2) {
    return { categories: [], brands: [], products: [] };
  }

  return fetchCachedSuggestions(normalizedQuery);
};
