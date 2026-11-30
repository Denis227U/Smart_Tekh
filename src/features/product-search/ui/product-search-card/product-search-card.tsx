import Image from 'next/image';
import Link from 'next/link';
import { ROUTES } from '@/src/shared/routes';
import { HighlightText } from '@/src/shared/ui/common';
import type { SearchProductDto } from '../../model/types';
import s from './product-search-card.module.scss';

export function ProductSearchCard({
  product,
  query,
  onSelect,
}: {
  product: SearchProductDto;
  query: string;
  onSelect?: () => void;
}) {
  const href = ROUTES.PRODUCT(product.categorySlug, product.slug);

  return (
    <Link
      href={href}
      className={s.card}
      onClick={onSelect}
    >
      <div className={s.imageWrapper}>
        {product.coverThumbnail ? (
          <Image
            src={product.coverThumbnail}
            alt={product.coverImageAlt || product.title}
            width={48}
            height={48}
            className={s.image}
          />
        ) : (
          <div className={s.placeholder} />
        )}
      </div>

      <div className={s.info}>
        <span className={s.title}>
          <HighlightText
            text={product.title}
            query={query}
            className={s.highlight}
          />
        </span>
        <span className={s.brand}>
          <HighlightText
            text={product.brand}
            query={query}
            className={s.highlight}
          />
        </span>
      </div>

      <div className={s.prices}>
        <span className={s.price}>
          {product.price.toLocaleString('ru-RU')} ₽
        </span>
        {product.oldPrice && (
          <span className={s.oldPrice}>
            {product.oldPrice.toLocaleString('ru-RU')} ₽
          </span>
        )}
      </div>
    </Link>
  );
}
