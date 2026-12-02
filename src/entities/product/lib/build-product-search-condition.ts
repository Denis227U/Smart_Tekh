import type { PrismaProductWhereInput } from '@/src/shared/api';

/**
 * Builds a Prisma `where` filter condition for case-insensitive product search.
 *
 * Matches the trimmed query across product title, brand, category name,
 * description, and searchable product characteristic values.
 *
 * @param [query] - Raw search string from user input or URL parameters.
 * @returns Prisma `OR` filter object, or `null` if the query is empty or whitespace-only.
 */
export const buildProductSearchCondition = (
  query?: string,
): PrismaProductWhereInput | null => {
  const trimmed = query?.trim();
  if (!trimmed) return null;

  return {
    OR: [
      { title: { contains: trimmed, mode: 'insensitive' } },
      { brand: { contains: trimmed, mode: 'insensitive' } },
      { category: { name: { contains: trimmed, mode: 'insensitive' } } },
      { description: { contains: trimmed, mode: 'insensitive' } },
      {
        characteristics: {
          some: {
            isSearchable: true,
            value: { contains: trimmed, mode: 'insensitive' },
          },
        },
      },
    ],
  };
};
