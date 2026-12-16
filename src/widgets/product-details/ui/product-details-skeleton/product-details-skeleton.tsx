import { cn } from '@/src/shared/lib';
import { HeadingSkeleton, Skeleton } from '@/src/shared/ui/common';
import s from './product-details-skeleton.module.scss';
import deliveryStyles from '../product-delivery-info/product-delivery-info.module.scss';
import detailsStyles from '../product-details-content/product-details-content.module.scss';

export const ProductDetailsSkeleton = () => {
  return (
    <>
      <HeadingSkeleton
        variant='h1'
        lines={2}
        width='90%'
        lastLineWidth='60%'
        className={detailsStyles.title}
      />

      <div
        className={detailsStyles.grid}
        aria-hidden='true'
      >
        <div className={detailsStyles.review}>
          <Skeleton
            width={116}
            height={24}
          />
          <Skeleton
            width={48}
            height={24}
          />
        </div>

        <div className={cn(detailsStyles.prices, s.prices)}>
          <Skeleton
            className={detailsStyles.priceOld}
            width={54}
            height={19}
          />
          <Skeleton
            className={s.discount}
            width={44}
            height={19}
          />
          <Skeleton
            className={detailsStyles.priceCurrent}
            width={92}
            height={32}
          />
        </div>

        <div className={detailsStyles.actionsFirst}>
          <Skeleton
            width='var(--size-button)'
            height='var(--size-button)'
          />
          <Skeleton
            width='var(--size-button)'
            height='var(--size-button)'
          />
        </div>

        <div className={detailsStyles.actionsSecond}>
          <Skeleton height='var(--size-button)' />
          <Skeleton height='var(--size-button)' />
        </div>
      </div>

      <div
        className={detailsStyles.footer}
        aria-hidden='true'
      >
        <div className={deliveryStyles.list}>
          {Array.from({ length: 2 }).map((_, index) => (
            <div
              key={index}
              className={deliveryStyles.item}
            >
              <Skeleton
                width={24}
                height={24}
              />
              <HeadingSkeleton
                variant='h6'
                width={90}
                className={deliveryStyles.title}
              />
              <div className={cn(deliveryStyles.text, s.deliveryLines)}>
                <Skeleton
                  width='95%'
                  height={15}
                />
                <Skeleton
                  width='85%'
                  height={15}
                />
                <Skeleton
                  width='65%'
                  height={15}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};
