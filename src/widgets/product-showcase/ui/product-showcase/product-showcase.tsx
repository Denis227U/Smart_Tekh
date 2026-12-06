import { AddToCartButton } from '@/src/features/add-to-cart';
import { BuyNowButton } from '@/src/features/buy-now';
import type { CartProductDto } from '@/src/entities/cart';
import { ProductCard, type ProductDto } from '@/src/entities/product';
import { Button } from '@/src/shared/ui/client';
import { Grid, Icon, ShowcaseBlock } from '@/src/shared/ui/common';
import s from './product-showcase.module.scss';

export const ProductShowcase = ({
  title,
  viewAllHref,
  viewAllLabel = 'Все товары',
  products,
  preloadImages = false,
  className,
  userId,
}: {
  title: string;
  viewAllHref?: string;
  viewAllLabel?: string;
  products: ProductDto[];
  preloadImages?: boolean;
  className?: string;
  userId?: string;
}) => {
  if (!products.length) return null;

  return (
    <ShowcaseBlock
      title={title}
      viewAllHref={viewAllHref}
      viewAllLabel={viewAllLabel}
      className={className}
    >
      <Grid
        columns={4}
        gap={0}
        className={s.grid}
      >
        {products.map((p, index) => {
          const cartProductData: CartProductDto = {
            id: p.id,
            title: p.title,
            slug: p.slug,
            price: p.price,
            oldPrice: p.oldPrice,
            stock: p.stock,
            coverThumbnail: p.coverThumbnail,
            coverImageAlt: p.coverImageAlt,
          };

          return (
            <ProductCard
              key={p.id}
              {...p}
              titleTag='h3'
              preload={preloadImages && index < 4}
              addToFavoriteBtn={
                <Button variant='outline-gray'>
                  <Icon name='Like' />
                </Button>
              }
              addToCompareBtn={
                <Button variant='outline-gray'>
                  <Icon name='Chart' />
                </Button>
              }
              quickBuyBtn={<BuyNowButton product={cartProductData} />}
              buyBtn={
                <AddToCartButton
                  productId={p.id}
                  userId={userId}
                  productData={cartProductData}
                />
              }
            />
          );
        })}
      </Grid>
    </ShowcaseBlock>
  );
};
