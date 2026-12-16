import { CatalogSidebarSkeleton } from '@/src/widgets/catalog-sidebar';
import { ProductCatalogSkeleton } from '@/src/widgets/product-catalog';
import { ProductSortSkeleton } from '@/src/features/product-sort';
import s from './catalog-page-skeleton.module.scss';
import pageStyles from '../catalog-page/catalog-page.module.scss';

export const CatalogPageSkeleton = () => {
  return (
    <div
      className={pageStyles.inner}
      aria-hidden='true'
    >
      <aside className={pageStyles.filters}>
        <CatalogSidebarSkeleton />
      </aside>

      <div className={pageStyles.content}>
        <div className={s.toolbar}>
          <div className={s.sort}>
            <ProductSortSkeleton />
          </div>
        </div>

        <div className={pageStyles.grid}>
          <ProductCatalogSkeleton />
        </div>
      </div>
    </div>
  );
};
