import {
  DEFAULT_PRODUCTS_PER_PAGE,
  ProductCardSkeleton,
} from '@/src/entities/product';
import { PaginationSkeleton } from '@/src/shared/ui/client';
import { Grid } from '@/src/shared/ui/common';
import contentStyles from '../product-catalog-content/product-catalog-content.module.scss';

export const ProductCatalogSkeleton = ({
  count = DEFAULT_PRODUCTS_PER_PAGE,
}: {
  count?: number;
}) => {
  return (
    <div aria-hidden='true'>
      <Grid
        columns={3}
        gap={0}
        className={contentStyles.list}
      >
        {Array.from({ length: count }).map((_, index) => (
          <ProductCardSkeleton key={index} />
        ))}
      </Grid>

      <PaginationSkeleton />
    </div>
  );
};
