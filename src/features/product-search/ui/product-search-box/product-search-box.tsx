'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { RefObject, SubmitEvent } from 'react';
import { ROUTES } from '@/src/shared/routes';
import { Button } from '@/src/shared/ui/client';
import { HighlightText } from '@/src/shared/ui/common';
import { useSearchSuggestions } from '../../model/useSearchSuggestions';
import { ProductSearchCard } from '../product-search-card/product-search-card';
import { ProductSearchStatus } from '../product-search-status/product-search-status';
import { SearchForm } from '../search-form/search-form';
import s from './product-search-box.module.scss';

type BaseProps = {
  onNavigate: () => void;
  inputRef?: RefObject<HTMLInputElement | null>;
};

type ProductSearchBoxProps = BaseProps &
  (
    | {
        variant?: 'desktop';
        onClose?: () => void;
      }
    | {
        variant: 'mobile';
        onClose?: never;
      }
  );

export function ProductSearchBox({
  onNavigate,
  onClose,
  inputRef,
  variant = 'desktop',
}: ProductSearchBoxProps) {
  const router = useRouter();
  const { query, setQuery, suggestions, isLoading } = useSearchSuggestions();

  const { categories, brands, products } = suggestions;
  const hasResults =
    categories.length > 0 || brands.length > 0 || products.length > 0;
  const trimmed = query.trim();
  const catalogSearchUrl = ROUTES.CATALOG.SEARCH(trimmed);

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!trimmed) return;

    onNavigate();
    router.push(catalogSearchUrl);
  };

  const handleActionClick = () => {
    if (query) {
      setQuery('');
      inputRef?.current?.focus();
      return;
    }

    onClose?.();
  };

  const showActionBtn = variant === 'desktop' || query.length > 0;

  return (
    <div
      className={s.box}
      data-variant={variant}
    >
      <SearchForm
        query={query}
        onChange={setQuery}
        onSubmit={handleSubmit}
        onClearOrClose={handleActionClick}
        inputRef={inputRef}
        showActionBtn={showActionBtn}
        variant={variant}
      />

      {trimmed.length >= 2 && (
        <div className={s.dropdown}>
          {isLoading ? (
            <ProductSearchStatus />
          ) : hasResults ? (
            <>
              {(categories.length > 0 || brands.length > 0) && (
                <div className={s.quickLinks}>
                  {categories.map((cat) => (
                    <Link
                      key={cat.id}
                      href={ROUTES.CATALOG.CATEGORY(cat.slug)}
                      onClick={onNavigate}
                      className={s.quickLink}
                    >
                      <span className={s.badge}>Категория</span>
                      <span>
                        <HighlightText
                          text={cat.name}
                          query={trimmed}
                          className={s.highlight}
                        />
                      </span>
                    </Link>
                  ))}

                  {brands.map((brand) => (
                    <Link
                      key={brand}
                      href={ROUTES.CATALOG.SEARCH(brand)}
                      onClick={onNavigate}
                      className={s.quickLink}
                    >
                      <span className={s.badge}>Бренд</span>
                      <span>
                        <HighlightText
                          text={brand}
                          query={trimmed}
                          className={s.highlight}
                        />
                      </span>
                    </Link>
                  ))}
                </div>
              )}

              {products.length > 0 && (
                <div className={s.productsSection}>
                  <div className={s.sectionTitle}>Товары</div>
                  <div className={s.list}>
                    {products.map((product) => (
                      <ProductSearchCard
                        key={product.id}
                        product={product}
                        query={trimmed}
                        onSelect={onNavigate}
                      />
                    ))}
                  </div>
                </div>
              )}

              <div className={s.footer}>
                <Button
                  href={catalogSearchUrl}
                  className={s.showAllBtn}
                  onClick={onNavigate}
                >
                  Показать все результаты по запросу «{query}» →
                </Button>
              </div>
            </>
          ) : (
            <div className={s.status}>
              По запросу «{trimmed}» ничего не найдено
            </div>
          )}
        </div>
      )}
    </div>
  );
}
