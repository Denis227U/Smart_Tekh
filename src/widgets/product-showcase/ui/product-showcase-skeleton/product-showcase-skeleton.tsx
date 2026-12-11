import { ProductCardSkeleton } from '@/src/entities/product';
import { Grid, ShowcaseBlockSkeleton } from '@/src/shared/ui/common';

export const ProductShowcaseSkeleton = ({
  title,
  showStaticViewAll,
  viewAllLabel,
  titleTag,
  hideViewAll,
  titleWidth,
  count = 4,
  className,
  gridClassName,
}: {
  title?: string;
  showStaticViewAll?: boolean;
  viewAllLabel?: string;
  titleTag?: 'h1' | 'h2' | 'h3' | 'h4';
  hideViewAll?: boolean;
  titleWidth?: number | string;
  count?: number;
  className?: string;
  gridClassName?: string;
}) => {
  return (
    <ShowcaseBlockSkeleton
      title={title}
      showStaticViewAll={showStaticViewAll}
      viewAllLabel={viewAllLabel}
      titleTag={titleTag}
      hideViewAll={hideViewAll}
      titleWidth={titleWidth}
      className={className}
    >
      <Grid
        columns={4}
        gap={0}
        className={gridClassName}
      >
        {Array.from({ length: count }).map((_, index) => (
          <ProductCardSkeleton key={index} />
        ))}
      </Grid>
    </ShowcaseBlockSkeleton>
  );
};
