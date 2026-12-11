import { Suspense } from 'react';
import { getShuffledShowcaseCategories } from '../api/get-shuffled-showcase-categories';
import { CategoryShowcase } from './category-showcase';
import { ProductShowcaseSkeleton } from './product-showcase-skeleton/product-showcase-skeleton';

interface RandomCategoryShowcaseProps {
  /** Zero-based index of the random category slot on the page */
  slot: number;
}
const RandomCategoryAsync = async ({ slot }: RandomCategoryShowcaseProps) => {
  const categories = await getShuffledShowcaseCategories();
  const category = categories[slot];

  // If matching categories are fewer than page slots
  if (!category) return null;

  return (
    <CategoryShowcase
      title={category.name}
      categorySlug={category.slug}
    />
  );
};

export const RandomCategoryShowcase = ({
  slot,
}: RandomCategoryShowcaseProps) => (
  <Suspense fallback={<ProductShowcaseSkeleton titleWidth={260} />}>
    <RandomCategoryAsync slot={slot} />
  </Suspense>
);
