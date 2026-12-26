import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import {
  CatalogSidebar,
  CatalogSidebarSkeleton,
} from '@/src/widgets/catalog-sidebar';
import { CatalogToolbar } from '@/src/widgets/catalog-toolbar';
import { PageHeader } from '@/src/widgets/page-header';
import {
  ProductCatalog,
  ProductCatalogSkeleton,
} from '@/src/widgets/product-catalog';
import { CatalogParamsProvider } from '@/src/entities/product';
import { createBreadcrumbs } from '@/src/shared/lib';
import { Container, RoutePropsResolver } from '@/src/shared/ui/common';
import { getValidatedSort } from '../../lib/get-validated-sort';
import { CatalogHeader } from '../catalog-header/catalog-header';
import { CatalogPageSkeleton } from '../catalog-page-skeleton/catalog-page-skeleton';
import s from './catalog-page.module.scss';

const resolveCategorySlug = (categorySlug?: string[]) => {
  if (categorySlug && categorySlug.length > 1) {
    notFound();
  }

  return categorySlug?.[0];
};

export const CatalogPage = ({
  params,
  searchParams,
}: {
  params: Promise<{ categorySlug?: string[] }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
  return (
    <>
      <Container>
        <RoutePropsResolver
          params={params}
          searchParams={searchParams}
          fallback={
            <PageHeader
              title='Каталог'
              breadcrumbs={createBreadcrumbs([{ label: 'Каталог' }])}
            />
          }
        >
          {({
            params: { categorySlug },
            searchParams: resolvedSearchParams,
          }) => {
            const slug = resolveCategorySlug(categorySlug);

            const query =
              typeof resolvedSearchParams.q === 'string'
                ? resolvedSearchParams.q.trim()
                : undefined;

            return (
              <CatalogHeader
                categorySlug={slug}
                query={query}
              />
            );
          }}
        </RoutePropsResolver>
      </Container>

      <Container className={s.container}>
        <Suspense fallback={<CatalogPageSkeleton />}>
          <CatalogParamsProvider>
            <div className={s.inner}>
              <aside className={s.filters}>
                <RoutePropsResolver
                  params={params}
                  searchParams={searchParams}
                  fallback={<CatalogSidebarSkeleton />}
                >
                  {({ params: { categorySlug }, searchParams }) => {
                    const slug = resolveCategorySlug(categorySlug);

                    const query =
                      typeof searchParams.q === 'string'
                        ? searchParams.q
                        : undefined;

                    return (
                      <CatalogSidebar
                        categorySlug={slug}
                        query={query}
                      />
                    );
                  }}
                </RoutePropsResolver>
              </aside>

              <div className={s.content}>
                <CatalogToolbar />

                <div className={s.grid}>
                  <RoutePropsResolver
                    params={params}
                    searchParams={searchParams}
                    fallback={<ProductCatalogSkeleton />}
                  >
                    {({ params: { categorySlug }, searchParams }) => {
                      const { page, priceMin, priceMax, characteristics, q } =
                        searchParams;

                      const slug = resolveCategorySlug(categorySlug);

                      const validatedSort = getValidatedSort({
                        categorySlug,
                        searchParams,
                      });

                      const query = typeof q === 'string' ? q : undefined;

                      return (
                        <ProductCatalog
                          key={JSON.stringify(searchParams)}
                          categorySlug={slug}
                          priceMin={priceMin ? Number(priceMin) : undefined}
                          priceMax={priceMax ? Number(priceMax) : undefined}
                          characteristics={
                            characteristics
                              ? JSON.parse(String(characteristics))
                              : undefined
                          }
                          page={Number(page) || undefined}
                          sort={validatedSort}
                          query={query}
                        />
                      );
                    }}
                  </RoutePropsResolver>
                </div>
              </div>
            </div>
          </CatalogParamsProvider>
        </Suspense>
      </Container>
    </>
  );
};
