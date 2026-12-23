import { PageHeader } from '@/src/widgets/page-header';
import {
  ProductDetails,
  ProductDetailsSkeleton,
} from '@/src/widgets/product-details';
import {
  ProductGallery,
  ProductGallerySkeleton,
} from '@/src/widgets/product-gallery';
import { ProductReviews } from '@/src/widgets/product-reviews';
import {
  ProductShowcaseSkeleton,
  RecommendedShowcase,
} from '@/src/widgets/product-showcase';
import { ProductTabs, ProductTabsSkeleton } from '@/src/widgets/product-tabs';
import { cn, createBreadcrumbs } from '@/src/shared/lib';
import { Container, RoutePropsResolver } from '@/src/shared/ui/common';
import { ProductHeader } from '../product-header/product-header';
import s from './product-page.module.scss';

export const ProductPage = ({
  params,
  searchParams,
}: {
  params: Promise<{ categorySlug: string; productSlug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
  return (
    <>
      <Container>
        <RoutePropsResolver
          params={params}
          searchParams={searchParams}
          fallback={
            <PageHeader breadcrumbs={createBreadcrumbs([{ label: '...' }])} />
          }
        >
          {({ params: { productSlug } }) => (
            <ProductHeader productSlug={productSlug} />
          )}
        </RoutePropsResolver>
      </Container>

      <Container
        tag='section'
        className={cn(s.wrapper, s.section)}
      >
        <RoutePropsResolver
          params={params}
          searchParams={searchParams}
          fallback={<ProductGallerySkeleton />}
        >
          {({ params: { productSlug } }) => (
            <ProductGallery productSlug={productSlug} />
          )}
        </RoutePropsResolver>

        <RoutePropsResolver
          params={params}
          searchParams={searchParams}
          fallback={<ProductDetailsSkeleton />}
        >
          {({ params: { productSlug } }) => (
            <ProductDetails productSlug={productSlug} />
          )}
        </RoutePropsResolver>
      </Container>

      <Container
        tag='section'
        className={s.section}
      >
        <RoutePropsResolver
          params={params}
          searchParams={searchParams}
          fallback={<ProductTabsSkeleton />}
        >
          {({ params: { productSlug } }) => (
            <ProductTabs
              productSlug={productSlug}
              reviews={<ProductReviews productSlug={productSlug} />}
            />
          )}
        </RoutePropsResolver>
      </Container>

      <Container
        tag='section'
        className={s.section}
      >
        <RoutePropsResolver
          params={params}
          searchParams={searchParams}
          fallback={<ProductShowcaseSkeleton />}
        >
          {({ params: { categorySlug, productSlug } }) => (
            <RecommendedShowcase
              categorySlug={categorySlug}
              productSlug={productSlug}
            />
          )}
        </RoutePropsResolver>
      </Container>
    </>
  );
};
